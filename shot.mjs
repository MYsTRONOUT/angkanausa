// AngkaNusa — ambil 4 tangkapan layar situs dari shots.json (Playwright).
import { chromium } from "playwright";
import { readFileSync } from "node:fs";

const shots = JSON.parse(readFileSync("shots.json", "utf8"));
const browser = await chromium.launch();
for (const s of shots) {
  const page = await browser.newPage({ viewport: s.viewport });
  const errors = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto(`http://localhost:8080/${s.path}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(700);
  await page.screenshot({ path: `screenshots/${s.file}`, type: "jpeg", quality: 82 });
  console.log(s.file, errors.length ? `ERRORS: ${errors.join(" | ")}` : "ok");
}
await browser.close();
