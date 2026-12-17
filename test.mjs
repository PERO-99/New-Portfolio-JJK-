import { chromium } from "playwright";
import c from "@sparticuz/chromium";
import assert from "node:assert/strict";
import fs from "node:fs";
fs.mkdirSync("evidence", { recursive: true });
const b = await chromium.launch(
  process.platform === "linux"
    ? { executablePath: await c.executablePath(), args: ["--no-sandbox"] }
    : {},
);
const errors = [];
try {
  for (const width of [390, 1440, 320, 375, 768, 1024, 1920]) {
    const reduced = ![390, 1440].includes(width);
    const t = await b.newPage({
      viewport: { width, height: 880 },
      reducedMotion: reduced ? "reduce" : "no-preference",
    });
    t.setDefaultTimeout(5000);
    t.on("pageerror", (e) => errors.push(e.message));
    t.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    await t.goto("http://127.0.0.1:3001");
    if (width === 390) await t.locator(".intro button").click();
    await t.waitForTimeout(reduced ? 400 : 3100);
    assert.equal(await t.locator("dialog[open]").count(), 0);
    assert(
      await t.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    assert(
      await t.evaluate(() =>
        [...document.links].every(
          (a) => !a.hash || document.getElementById(a.hash.slice(1)),
        ),
      ),
    );
    console.log(
      width,
      await t.evaluate(() =>
        performance.getEntriesByType("paint").map((p) => [p.name, p.startTime]),
      ),
    );
    const snap = async (name) =>
      t.screenshot({ path: "evidence/" + name + width + ".jpg", quality: 89 });
    await snap("hero");
    await t.locator("header button").click();
    await t.keyboard.press("Escape");
    await t.locator("header button").click();
    await t.locator('dialog a[href="#skills"]').click();
    await t.waitForTimeout(1100);
    await t.locator(".selector button").nth(1).click();
    assert.match(await t.locator(".skillText").innerText(), /React/);
    if (!reduced) {
      await t.waitForTimeout(700);
      await snap("techniques");
      for (const [name, q, f] of [
        ["ribbons", "#home", 0.96],
        ["geto", ".passage", 0.095],
        ["hall", ".passage", 0.365],
        ["sukuna", ".passage", 0.88],
        ["door", ".passage", 1],
        ["flight", ".passage", 0.62],
      ]) {
        await t.evaluate(
          ([q, f]) => {
            const e = document.querySelector(q);
            scrollTo(0, e.offsetTop + (e.offsetHeight - innerHeight) * f);
          },
          [q, f],
        );
        await t.waitForTimeout(550);
        await snap(name);
      }
      for (const id of [
        "work",
        "pipeline-medic-five",
        "records",
        "allies",
        "contact",
        "origin",
        "home",
      ]) {
        await t.evaluate(
          (id) => document.getElementById(id).scrollIntoView(),
          id,
        );
        await t.waitForTimeout(600);
        await snap(id);
      }
      await t.locator(".copy a").click();
      await t.waitForTimeout(1350);
      assert(
        Math.abs(
          await t
            .locator("#work")
            .evaluate((e) => e.getBoundingClientRect().top),
        ) < 25,
      );
      await t.locator('a[href="#project-vayu-zeta"]').click();
      await t.waitForTimeout(1300);
      await snap("demo");
      assert(t.url().endsWith("#project-vayu-zeta"));
      await t.goBack();
      await t.waitForTimeout(300);
      assert(t.url().endsWith("#work"));
      await t.goForward();
      await t.waitForTimeout(300);
      await t.reload();
      await t.waitForTimeout(500);
      assert.equal(await t.locator(".intro[open]").count(), 0);
    }
    await t.close();
  }
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
