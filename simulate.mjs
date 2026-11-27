import { chromium } from 'playwright'

const URL = 'https://waitlist-app-orcin.vercel.app/' 
const VISITORS = 20
const CONVERT_RATE = 0.3 //

const browser = await chromium.launch()

for (let i = 0; i < VISITORS; i++) {
  const context = await browser.newContext()
 
  await context.addInitScript((id) => {
    localStorage.setItem('visitor_id', id)
  }, `sim_${Date.now()}_${i}`)

  const page = await context.newPage()
  await page.goto(URL)
  await page.waitForLoadState('networkidle')
  await page.waitForTimeout(2000) // 

  if (Math.random() < CONVERT_RATE) {
    await page.fill('input[type="email"]', `sim${i}@example.com`)
    await page.click('button')
  }

  await page.waitForTimeout(6000) // 
  await context.close()
  console.log(`visitor ${i + 1}/${VISITORS} done`)
}

await browser.close()