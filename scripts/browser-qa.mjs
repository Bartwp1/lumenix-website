import { chromium } from 'playwright'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const base = process.env.BASE_URL || 'http://127.0.0.1:7100'
const routes = [
  '/',
  '/supplier-verification-china/',
  '/weekly-replenishment-china/',
  '/china-sourcing-agent-cost/',
  '/case-studies/ppe-certificate-check/',
  '/guides/clothing-supplier-comparison/',
  '/guides/multi-sku-reorder-management/',
  '/about/',
  '/china-sourcing-for-established-brands/',
  '/after-commission-savings-calculator/',
  '/resources/',
  '/sourcing-agent-vs-factory-direct/',
  '/privacy/',
  '/terms/',
]
const outDir = tmpdir()
const browser = await chromium.launch({ headless: true })
const results = []
const interaction = {}
let failed = false

for (const device of [
  { name: 'desktop', width: 1440, height: 1000 },
  { name: 'mobile', width: 390, height: 844 },
]) {
  for (const route of routes) {
    const page = await browser.newPage({ viewport: { width: device.width, height: device.height }, deviceScaleFactor: 1 })
    const errors = []
    const failedRequests = []
    page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()) })
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('response', (response) => { if (response.status() >= 400) failedRequests.push(`${response.status()} ${response.url()}`) })
    page.on('requestfailed', (request) => failedRequests.push(`FAILED ${request.url()} ${request.failure()?.errorText}`))
    const response = await page.goto(`${base}${route}`, { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(1600)
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
    await page.waitForTimeout(500)
    await page.evaluate(() => window.scrollTo(0, 0))
    await page.waitForTimeout(250)
    const metrics = await page.evaluate(() => ({
      title: document.title,
      h1Count: document.querySelectorAll('h1').length,
      h1: document.querySelector('h1')?.textContent?.replace(/\s+/g, ' ').trim(),
      viewportWidth: innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      brokenImages: [...document.images].filter((image) => image.complete && image.naturalWidth === 0).map((image) => image.src),
      emptyButtonNames: [...document.querySelectorAll('button')].filter((button) => !(button.textContent || '').trim() && !button.getAttribute('aria-label')).length,
      emptyLinkNames: [...document.querySelectorAll('a')].filter((link) => !(link.textContent || '').trim() && !link.getAttribute('aria-label') && !link.querySelector('img[alt]')).length,
      resourceCount: performance.getEntriesByType('resource').length,
      encodedBytes: performance.getEntriesByType('resource').reduce((sum, resource) => sum + (resource.encodedBodySize || 0), 0),
    }))
    const slug = route === '/' ? 'home' : route.replaceAll('/', '-').replace(/^-|-$/g, '')
    const screenshot = join(outDir, `lumenix-${device.name}-${slug}.jpg`)
    await page.screenshot({ path: screenshot, type: 'jpeg', quality: 72 })
    if (route === '/') {
      await page.screenshot({ path: join(outDir, `lumenix-${device.name}-home-full.jpg`), type: 'jpeg', quality: 68, fullPage: true })
    }
    const routeErrors = [...errors, ...failedRequests]
    if (response?.status() !== 200) routeErrors.push(`HTTP ${response?.status()}`)
    if (metrics.h1Count !== 1) routeErrors.push(`H1 count ${metrics.h1Count}`)
    if (metrics.documentWidth > metrics.viewportWidth + 1) routeErrors.push(`Horizontal overflow ${metrics.documentWidth} > ${metrics.viewportWidth}`)
    if (metrics.brokenImages.length) routeErrors.push(`Broken images ${metrics.brokenImages.join(', ')}`)
    if (metrics.emptyButtonNames) routeErrors.push(`${metrics.emptyButtonNames} unnamed buttons`)
    if (metrics.emptyLinkNames) routeErrors.push(`${metrics.emptyLinkNames} unnamed links`)
    if (routeErrors.length) failed = true
    results.push({ device: device.name, route, screenshot, errors: routeErrors, ...metrics })
    await page.close()
  }
}

// Desktop navigation and complete brief flow.
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } })
  const errors = []
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()) })
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto(base, { waitUntil: 'networkidle' })
  const navChecks = []
  for (const item of await page.locator('.desktop-nav a').all()) {
    const label = (await item.textContent())?.trim()
    const expected = await item.getAttribute('href')
    await item.click()
    await page.waitForTimeout(250)
    navChecks.push({ label, expected, actual: new URL(page.url()).pathname, pass: new URL(page.url()).pathname === expected })
    await page.goto(base, { waitUntil: 'networkidle' })
  }
  await page.locator('.header-cta').click()
  await page.waitForFunction(() => {
    const element = document.querySelector('#brief')
    if (!element) return false
    const rect = element.getBoundingClientRect()
    return rect.top < innerHeight && rect.bottom > 0
  }, { timeout: 10000 })
  const briefInView = await page.locator('#brief').evaluate((element) => {
    const rect = element.getBoundingClientRect()
    return rect.top < innerHeight && rect.bottom > 0
  })
  await page.locator('.form-submit').click()
  const validationErrors = await page.locator('.form-error').count()
  await page.locator('#brief-product').fill('Safety footwear')
  await page.locator('#brief-quantity').fill('500 pairs')
  await page.locator('#brief-destination').fill('United Kingdom')
  await page.locator('#brief-deadline').fill('March 2027')
  await page.locator('#brief-stage').selectOption('Verify an existing supplier')
  await page.locator('#brief-details').fill('Please check exact-model documents.')
  await page.locator('.form-submit').click()
  const summary = await page.locator('.brief-result pre').textContent()
  const whatsapp = await page.locator('.brief-result__actions a').first().getAttribute('href')
  const mailto = await page.locator('.brief-result__actions a').nth(1).getAttribute('href')
  const resultVisible = await page.locator('.brief-result').isVisible()
  await page.getByRole('button', { name: 'Edit this brief' }).click()
  const editWorks = await page.locator('.brief-form').isVisible()
  const secondFaq = page.locator('.home-faq details').nth(1)
  await secondFaq.locator('summary').click()
  const faqOpens = await secondFaq.getAttribute('open') !== null
  const checks = {
    navChecks,
    briefInView,
    validationErrors,
    resultVisible,
    summaryHasDetails: Boolean(summary?.includes('Safety footwear') && summary?.includes('500 pairs') && summary?.includes('United Kingdom') && summary?.includes('exact-model documents')),
    whatsappValid: Boolean(whatsapp?.startsWith('https://wa.me/8615914302034?text=')),
    mailtoValid: Boolean(mailto?.startsWith('mailto:bartek@lumenixsourcing.com')),
    editWorks,
    faqOpens,
    errors,
  }
  if (!navChecks.every((check) => check.pass) || !briefInView || validationErrors !== 3 || !resultVisible || !checks.summaryHasDetails || !checks.whatsappValid || !checks.mailtoValid || !editWorks || !faqOpens || errors.length) failed = true
  interaction.desktop = checks
  await page.close()
}

// Calculator and downloadable resources.
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } })
  const errors = []
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()) })
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto(`${base}/after-commission-savings-calculator/`, { waitUntil: 'networkidle' })
  const initialText = await page.locator('.calculator-result').innerText()
  await page.locator('#calculator-currentTotal').fill('1000')
  await page.waitForFunction(() => document.querySelector('.calculator-result')?.textContent?.toLowerCase().includes('estimated additional cost'), { timeout: 3000 })
  const changedText = await page.locator('.calculator-result').innerText()
  const checks = {
    initialCommission: initialText.includes('930'),
    initialAssistedTotal: initialText.includes('19,330'),
    initialSavings: initialText.includes('670'),
    changedShowsAdditionalCost: changedText.toLowerCase().includes('estimated additional cost'),
    changedPercentage: changedText.includes('-1833.00%'),
    errors,
  }
  if (!checks.initialCommission || !checks.initialAssistedTotal || !checks.initialSavings || !checks.changedShowsAdditionalCost || !checks.changedPercentage || errors.length) failed = true
  interaction.calculator = checks

  await page.goto(`${base}/resources/`, { waitUntil: 'networkidle' })
  const cards = await page.locator('.resource-card').count()
  const downloadUrls = await page.locator('.resource-card').evaluateAll((links) => links.map((link) => link.href))
  const downloadChecks = []
  for (const url of downloadUrls) {
    const response = await page.request.get(url)
    downloadChecks.push({ url, status: response.status(), pass: response.status() === 200 })
  }
  if (cards !== 4 || downloadChecks.some((check) => !check.pass) || downloadChecks.length !== 4) failed = true
  interaction.downloads = { cards, downloadChecks }
  await page.close()
}

// Mobile menu, route selection and Escape dismissal.
{
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
  await page.goto(base, { waitUntil: 'networkidle' })
  await page.getByRole('button', { name: 'Open menu' }).click()
  const menuVisible = await page.getByRole('dialog', { name: 'Navigation menu' }).isVisible()
  await page.screenshot({ path: join(outDir, 'lumenix-mobile-menu.jpg'), type: 'jpeg', quality: 72 })
  await page.locator('.mobile-menu nav a').first().click()
  await page.waitForTimeout(300)
  const mobileRouteWorks = new URL(page.url()).pathname === '/supplier-verification-china/'
  await page.goto(base, { waitUntil: 'networkidle' })
  await page.getByRole('button', { name: 'Open menu' }).click()
  await page.keyboard.press('Escape')
  const escapeCloses = await page.getByRole('dialog', { name: 'Navigation menu' }).count() === 0
  if (!menuVisible || !mobileRouteWorks || !escapeCloses) failed = true
  interaction.mobile = { menuVisible, mobileRouteWorks, escapeCloses }
  await page.close()
}

await browser.close()
console.log(JSON.stringify({ failed, results, interaction }, null, 2))
process.exit(failed ? 1 : 0)
