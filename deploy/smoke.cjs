const assert = require("node:assert/strict");
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const base = "http://127.0.0.1:4217/";

async function smoke() {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ reducedMotion: "reduce" });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("response", (response) => {
      if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
    });
    for (const width of [320, 390, 430, 1280, 1440]) {
      await page.setViewportSize({ width, height: width < 500 ? 740 : 900 });
      assert.equal((await page.goto(base)).status(), 200);
      await page.locator(".collage-art").evaluate((image) => image.decode());
      assert.equal(await page.locator("h1").count(), 1);
      const screen = await page.evaluate(() => ({
        width: innerWidth, height: innerHeight, content: document.documentElement.scrollWidth,
        ctaBottom: document.querySelector(".hero-actions a").getBoundingClientRect().bottom,
        heroBottom: document.querySelector(".hero").getBoundingClientRect().bottom,
      }));
      assert(screen.content <= screen.width, `Horizontal overflow at ${width}px`);
      assert(screen.heroBottom >= screen.height - 2, `First section is shorter than the screen at ${width}px`);
      assert(screen.ctaBottom <= screen.height, `Demo button below first screen at ${width}px`);
    }
    await page.locator(".hero-actions a").focus();
    await page.keyboard.press("Enter");
    assert.equal(await page.evaluate(() => document.activeElement.id), "demo");
    await page.keyboard.press("Tab");
    assert.equal(await page.evaluate(() => document.activeElement.id), "demo-email");
    const email = page.locator("#demo-email");
    const submit = page.locator(".demo-form button");
    const traffic = [];
    const onRequest = (request) => {
      if (request.method() !== "GET" || request.url() !== new URL("favicon.png", base).href) {
        traffic.push(request.url());
      }
    };
    page.on("request", onRequest);
    await submit.click();
    assert.equal(await page.locator("#demo-error").innerText(), "Введите email");
    await email.fill("name@");
    await submit.click();
    assert.equal(await page.locator("#demo-error").innerText(), "Проверьте формат email");
    await email.fill("name@example.com");
    await submit.click();
    assert.equal(await page.locator(".form-status").innerText(), "Email проверен. Данные не отправлены.");
    assert.equal(await email.inputValue(), "");
    assert.deepEqual(traffic, []);
    page.off("request", onRequest);
    await page.reload();
    assert.equal(await page.locator(".form-status").innerText(), "");
    const faq = page.locator(".faq-list summary").first();
    await faq.focus();
    await page.keyboard.press("Space");
    assert(await faq.evaluate((summary) => summary.parentElement.open));
    await page.locator("#course-demo > summary").click();
    assert.equal(await page.locator(".example-course").count(), 3);
    await page.locator(".example-course").nth(1).click();
    assert(await page.locator("#example-course-title").isVisible());
    assert.deepEqual(errors, []);
    console.log("LMS smoke passed: 5 widths, images, keyboard, FAQ, form, course examples");
  } finally {
    await browser.close();
  }
}
smoke().catch((error) => { console.error(error); process.exitCode = 1; });
