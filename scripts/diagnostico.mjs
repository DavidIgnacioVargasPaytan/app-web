import { chromium } from 'playwright-core'

const BASE = 'http://localhost:4173/'
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const navegador = await chromium.launch({ executablePath: CHROME, headless: true })
const pagina = await navegador.newPage({ viewport: { width: 320, height: 720 } })
await pagina.goto(`${BASE}#/`, { waitUntil: 'networkidle' })
await pagina.waitForTimeout(400)
const datos = await pagina.evaluate(() => {
  const ancho = window.innerWidth
  const infractores = []
  document.querySelectorAll('*').forEach((el) => {
    const rect = el.getBoundingClientRect()
    if (rect.right > ancho + 0.5 || rect.left < -0.5) {
      infractores.push({
        tag: el.tagName.toLowerCase(),
        clase: el.className && typeof el.className === 'string' ? el.className.slice(0, 70) : '',
        left: Math.round(rect.left * 10) / 10,
        right: Math.round(rect.right * 10) / 10,
        width: Math.round(rect.width * 10) / 10,
      })
    }
  })
  return { ancho, scrollWidth: document.documentElement.scrollWidth, infractores }
})
console.log(JSON.stringify(datos, null, 2))
await navegador.close()
