import { chromium } from "playwright";

const out = "/Users/rahul/Desktop/CFGT/tasks/mifos-operations-proof/screenshots";
const url = "file:///Users/rahul/Desktop/CFGT/tasks/mifos-operations-proof/lowfi-wireframes.html";
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1400, height: 1000 } });
await page.goto(url);
for (const id of ["wf-shell", "wf-tx", "wf-fail", "wf-voucher", "wf-modules"]) {
  await page.locator(`#${id}`).screenshot({ path: `${out}/${id}.png` });
}
await browser.close();
console.log("wireframes done");
