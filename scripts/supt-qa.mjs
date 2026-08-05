import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const errors = [];
page.on("console", (msg) => {
  if (msg.type() === "error") errors.push(msg.text());
});
page.on("pageerror", (err) => errors.push(err.message));

await page.goto("http://127.0.0.1:8080/", { waitUntil: "networkidle", timeout: 60000 });
await page.waitForTimeout(800);

await page.getByRole("button", { name: "GUE-like spacings" }).click();
await page.waitForTimeout(900);
await page.screenshot({ path: "/workspace/screenshots/supt-probe-gue.png", fullPage: true });

const dijGue = await page.locator("text=Geometric address").locator("..").locator(".mono").first().textContent();
console.log("GUE d_ij:", dijGue);

await page.getByRole("button", { name: "Coherent lattice" }).click();
await page.waitForTimeout(700);
const dijCoh = await page.locator("text=Geometric address").locator("..").locator(".mono").first().textContent();
console.log("Coherent d_ij:", dijCoh);
await page.screenshot({ path: "/workspace/screenshots/supt-probe-coherent.png", fullPage: true });

await page.getByRole("button", { name: "Clutch oscillator" }).click();
await page.waitForTimeout(600);
const dijClu = await page.locator("text=Geometric address").locator("..").locator(".mono").first().textContent();
console.log("Clutch d_ij:", dijClu);

await page.getByRole("tab", { name: /Field Console/i }).click();
await page.waitForTimeout(500);
await page.getByRole("button", { name: /Reflect in the field/i }).click();
await page.waitForTimeout(400);
await page.screenshot({ path: "/workspace/screenshots/supt-field.png", fullPage: true });
const hScore = await page.locator("text=Harmonic score H").locator("..").locator(".mono").first().textContent();
console.log("Harmonic H:", hScore);

await page.getByRole("tab", { name: /Atlas/i }).click();
await page.waitForTimeout(400);
await page.screenshot({ path: "/workspace/screenshots/supt-atlas.png", fullPage: true });

await page.setViewportSize({ width: 390, height: 844 });
await page.getByRole("tab", { name: /Probe Lab/i }).click();
await page.waitForTimeout(400);
await page.screenshot({ path: "/workspace/screenshots/supt-mobile.png", fullPage: true });

console.log("console/page errors:", errors.length ? errors : "none");
await browser.close();
console.log("OK");
