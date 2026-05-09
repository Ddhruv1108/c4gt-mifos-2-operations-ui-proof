import { chromium } from "playwright";

const url = "http://127.0.0.1:4173/";
const out = "/Users/rahul/Desktop/CFGT/tasks/mifos-operations-proof/screenshots";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1100 } });
await page.goto(url, { waitUntil: "networkidle" });

await page.screenshot({ path: `${out}/01-shell-role-nav.png`, fullPage: true });
await page.locator("#transactions").screenshot({ path: `${out}/02-transactions-failed-filter.png` });
await page.locator("#failures").screenshot({ path: `${out}/03-failure-dashboard.png` });
await page.locator("#vouchers").screenshot({ path: `${out}/04-voucher-import-status.png` });
await page.locator("#modules").screenshot({ path: `${out}/05-route-module-matrix.png` });

await browser.close();
console.log("screenshots done");

