#!/usr/bin/python3
"""Restricted SSH command for staging and switching this site's static release."""
import fcntl
import json
import os
from pathlib import Path, PurePosixPath
import re
import shutil
import stat
import subprocess
import sys
import tarfile
import tempfile
import time

BASE = Path("/var/www/mbsok-lms")
ROOT = BASE / "deploy"
RELEASES = ROOT / "releases"
STATE = ROOT / "state"
CURRENT = ROOT / "current"
PENDING = STATE / "pending.json"
ROLLBACK_AFTER = 360
ALLOWED_SUFFIXES = {".html", ".js", ".css", ".png", ".jpg", ".jpeg", ".svg", ".webp", ".woff2", ".woff", ".ico", ".txt"}
ASSETS = re.compile(r'(?:src|href)="(/assets/[A-Za-z0-9._-]+\.(?:js|css))"')
REVISION = re.compile(r"^[0-9a-f]{40}$")
MAX_UPLOAD = 48 * 1024 * 1024
MAX_FILES = 400


def valid_target(path):
    resolved = path.resolve(strict=True)
    if resolved.parent not in (BASE / "releases", RELEASES):
        raise ValueError("Invalid release path")
    if not (resolved / "index.html").is_file():
        raise ValueError("Release is missing index.html")
    return resolved


def set_current(path):
    approved = valid_target(path)
    with tempfile.TemporaryDirectory(dir=ROOT) as temp:
        link = Path(temp) / "link"
        link.symlink_to(approved)
        os.replace(link, CURRENT)


def read_pending():
    return json.loads(PENDING.read_text()) if PENDING.exists() else None


def write_pending(data):
    with tempfile.NamedTemporaryFile(mode="w", dir=STATE, delete=False) as handle:
        json.dump(data, handle)
    os.replace(handle.name, PENDING)


def rollback(entry):
    if CURRENT.resolve() == Path(entry["next"]):
        set_current(Path(entry["previous"]))
        print("Previous release restored", flush=True)
    PENDING.unlink(missing_ok=True)


def expire():
    entry = read_pending()
    if entry and time.time() >= entry["expires"]:
        rollback(entry)


def verify_tree(directory, revision):
    expect = {"index.html", "release-id.txt", "images/landing-paper.webp"}
    for part in expect:
        file = directory / part
        if not file.is_file() or file.stat().st_size == 0:
            raise ValueError(f"Missing release file: {part}")
    if (directory / "release-id.txt").read_text().strip() != revision:
        raise ValueError("Build revision does not match")
    page = (directory / "index.html").read_text()
    assets = sorted(set(ASSETS.findall(page)))
    if "MBSok LMS" not in page or len(assets) < 2:
        raise ValueError("Build does not look like the LMS")
    for asset in assets:
        path = directory / asset.lstrip("/")
        if not path.is_file() or not path.stat().st_size:
            raise ValueError(f"Missing build asset: {asset}")
    return ["/index.html", "/release-id.txt", "/images/landing-paper.webp", *assets]


def extract(directory):
    count = total = 0
    with tarfile.open(fileobj=sys.stdin.buffer, mode="r|gz") as archive:
        for member in archive:
            count += 1
            if count > MAX_FILES:
                raise ValueError("Too many archive entries")
            path = PurePosixPath(member.name)
            if path.is_absolute() or any(
                n in (".", "..") or re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9._-]*", n) is None
                for n in path.parts
            ):
                raise ValueError("Invalid archive entry")
            if not path.parts:
                if member.isdir():
                    continue
                raise ValueError("Invalid archive root")
            out = directory.joinpath(*path.parts)
            if member.isdir():
                out.mkdir(parents=True, exist_ok=True)
            elif member.isfile() and out.suffix.lower() in ALLOWED_SUFFIXES:
                total += member.size
                if total > MAX_UPLOAD:
                    raise ValueError("Release too large")
                out.parent.mkdir(parents=True, exist_ok=True)
                with archive.extractfile(member) as source, out.open("xb") as dest:
                    shutil.copyfileobj(source, dest)
            else:
                raise ValueError("Only ordinary static website files are accepted")


def origin(path):
    return subprocess.check_output([
        "/usr/bin/curl", "--noproxy", "*", "--fail", "--silent", "--show-error",
        "--connect-timeout", "3", "--max-time", "8",
        "--resolve", "mbsok.ru:443:127.0.0.1", f"https://mbsok.ru{path}",
    ])


def verify_origin(release, revision):
    for asset in verify_tree(release, revision):
        if origin(asset) != (release / asset.lstrip("/")).read_bytes():
            raise ValueError(f"Origin returned the wrong content for {asset}")


def deploy(revision):
    if read_pending():
        raise RuntimeError("Another deployment is awaiting confirmation")
    release = RELEASES / f"{revision}-{time.time_ns()}"
    with tempfile.TemporaryDirectory(dir=RELEASES) as tmp:
        stage = Path(tmp)
        stage.chmod(0o755)
        extract(stage)
        verify_tree(stage, revision)
        stage.rename(release)
    entry = {"revision": revision, "previous": str(valid_target(CURRENT)), "next": str(release),
             "expires": time.time() + ROLLBACK_AFTER}
    write_pending(entry)
    try:
        set_current(release)
        verify_origin(release, revision)
    except Exception:
        rollback(entry)
        raise
    print(f"Staged and served {revision}; awaiting external confirmation", flush=True)


def main():
    os.umask(0o022)
    command = os.environ.get("SSH_ORIGINAL_COMMAND", "").split()
    if len(command) == 1 and command[0] == "status":
        print("LMS deploy key is limited to this site", flush=True)
        return
    local_watchdog = not command and sys.argv[1:] == ["expire"]
    if not local_watchdog and (len(command) != 2 or command[0] not in
                               {"deploy", "confirm", "rollback"} or not REVISION.fullmatch(command[1])):
        raise ValueError("Unsupported deployment command")
    with (STATE / "lock").open("a") as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        expire()
        if local_watchdog:
            return
        verb, rev = command
        if verb == "deploy":
            deploy(rev)
            return
        entry = read_pending()
        if not entry or entry["revision"] != rev:
            if verb == "rollback":
                return
            raise ValueError("Release is no longer awaiting confirmation")
        if verb == "rollback":
            rollback(entry)
        else:
            if CURRENT.resolve() != Path(entry["next"]):
                raise ValueError("Release is not active")
            verify_origin(Path(entry["next"]), rev)
            PENDING.unlink()
            print(f"Confirmed {rev}", flush=True)


if __name__ == "__main__":
    try:
        main()
    except Exception as error:
        print(f"LMS deploy: {error}", file=sys.stderr, flush=True)
        sys.exit(1)
