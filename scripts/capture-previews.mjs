import fs from 'node:fs';
import { chromium } from 'playwright';

const sites = [
  { name: 'devpulse', url: 'https://devpulse-web.pages.dev/' },
  { name: 'pixel-kit', url: 'https://pixel-kit.pages.dev/' },
  { name: 'downlodly', url: 'https://downlodly.vercel.app/' },
  { name: 'optimus-prime', url: 'https://msdlabreserchai.vercel.app/' },
];

fs.mkdirSync('assets/previews', { recursive: true });

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1280, height: 720 },
  colorScheme: 'dark',
  deviceScaleFactor: 1,
});

for (const site of sites) {
  const page = await context.newPage();
  try {
    await page.goto(site.url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
    await page.waitForTimeout(3000);
    await page.screenshot({
      path: `assets/previews/${site.name}.jpg`,
      type: 'jpeg',
      quality: 90,
    });
    console.log(`Captured ${site.name}`);
  } catch (err) {
    console.error(`Failed ${site.name}: ${err.message}`);
  } finally {
    await page.close();
  }
}

await browser.close();
