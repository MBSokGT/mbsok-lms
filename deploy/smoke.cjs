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
      if (response.status() >= 400)
        errors.push(`${response.status()} ${response.url()}`);
    });
    for (const width of [320, 390, 430, 768, 1024, 1280, 1440]) {
      await page.setViewportSize({ width, height: width < 500 ? 740 : 900 });
      assert.equal((await page.goto(base)).status(), 200);
      await page.locator(".collage-art").evaluate((image) => image.decode());
      assert.equal(await page.locator("h1").count(), 1);
      const screen = await page.evaluate(() => ({
        width: innerWidth,
        height: innerHeight,
        content: document.documentElement.scrollWidth,
        ctaBottom: document
          .querySelector(".hero-actions a")
          .getBoundingClientRect().bottom,
        heroBottom: document.querySelector(".hero").getBoundingClientRect()
          .bottom,
        artBottom: document
          .querySelector(".landing-collage")
          .getBoundingClientRect().bottom,
        titleFont: parseFloat(
          getComputedStyle(document.querySelector("h1")).fontSize,
        ),
        subtitleFont: parseFloat(
          getComputedStyle(document.querySelector(".hero-subtitle")).fontSize,
        ),
        audienceFont: parseFloat(
          getComputedStyle(document.querySelector(".hero-audience")).fontSize,
        ),
        sectionHeights: [
          ...document.querySelectorAll("main > .section:not(.demo)"),
        ].map((el) => el.getBoundingClientRect().height),
        titleWidth: document.querySelector("h1").clientWidth,
        titleContent: document.querySelector("h1").scrollWidth,
        brandRight: document
          .querySelector(".site-header .brand")
          .getBoundingClientRect().right,
        headerButtonLeft: document
          .querySelector(".site-header .button")
          .getBoundingClientRect().left,
      }));
      assert(
        screen.content <= screen.width,
        `Horizontal overflow at ${width}px`,
      );
      assert(
        screen.titleContent <= screen.titleWidth + 1,
        `Heading text clips at ${width}px`,
      );
      assert(
        screen.brandRight < screen.headerButtonLeft,
        `Header overlaps at ${width}px`,
      );
      assert(
        screen.artBottom <= screen.heroBottom + 1,
        `Hero artwork leaves its section at ${width}px`,
      );
      assert(
        screen.titleFont > screen.subtitleFont &&
          screen.subtitleFont > screen.audienceFont,
        `Text hierarchy is lost at ${width}px`,
      );
      assert(screen.titleFont <= 40, `Heading is oversized at ${width}px`);
      assert(
        screen.sectionHeights.every((height) => height >= screen.height - 1),
        `Content block is shorter than one screen at ${width}px`,
      );
      if (width >= 768)
        assert(
          Math.abs(screen.heroBottom - screen.height) <= 1,
          `First screen does not align with viewport at ${width}px`,
        );
      assert(
        screen.ctaBottom <= screen.height,
        `Demo button below first screen at ${width}px`,
      );
    }
    await page.locator(".hero-actions a").focus();
    await page.keyboard.press("Enter");
    assert.equal(await page.evaluate(() => document.activeElement.id), "demo");
    await page.keyboard.press("Tab");
    assert.equal(
      await page.evaluate(() => document.activeElement.id),
      "demo-email",
    );
    const email = page.locator("#demo-email");
    const submit = page.locator(".demo-form button");
    const traffic = [];
    const onRequest = (request) => {
      if (
        request.method() !== "GET" ||
        request.url() !== new URL("favicon.png", base).href
      ) {
        traffic.push(request.url());
      }
    };
    page.on("request", onRequest);
    await submit.click();
    assert.equal(
      await page.locator("#demo-error").innerText(),
      "Введите email",
    );
    await email.fill("name@");
    await submit.click();
    assert.equal(
      await page.locator("#demo-error").innerText(),
      "Проверьте формат email",
    );
    await email.fill("name@example.com");
    await submit.click();
    assert.equal(
      await page.locator(".form-status").innerText(),
      "Email проверен. Данные не отправлены.",
    );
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
    console.log(
      "LMS smoke passed: 7 widths, full-screen sections, text hierarchy, header, images, keyboard, FAQ, form, course examples",
    );
  } finally {
    await browser.close();
  }
}
smoke().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
