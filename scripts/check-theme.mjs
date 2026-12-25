import { chromium } from 'playwright'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const browser = await chromium.launch({ headless: true })
const results = []
for (const device of [{ name: 'desktop', width: 1440, height: 1000 }, { name: 'mobile', width: 390, height: 844 }]) {
  const page = await browser.newPage({ viewport: { width: device.width, height: device.height } })
  await page.goto(process.env.BASE_URL || 'http://127.0.0.1:7100/', { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(800)
  const palette = await page.evaluate(() => {
    const read = (selector, property) => getComputedStyle(document.querySelector(selector)).getPropertyValue(property)
    return {
      accent: read('.button--accent', 'background-color'),
      buttonText: read('.button--accent', 'color'),
      headerLink: read('.header-cta', 'color'),
      pageBackground: read('body', 'background-color'),
      headerBackground: read('.site-header', 'background-color'),
      galleryFilter: read('.home-hero__media img', 'filter'),
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: innerWidth,
    }
  })
  const screenshot = join(tmpdir(), `lumenix-original-theme-${device.name}.jpg`)
  await page.screenshot({ path: screenshot, type: 'jpeg', quality: 80 })
  results.push({ device: device.name, screenshot, ...palette })
  await page.close()
}
await browser.close()
console.log(JSON.stringify(results, null, 2))
