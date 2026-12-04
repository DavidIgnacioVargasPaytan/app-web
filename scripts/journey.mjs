import { chromium } from 'playwright-core'

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const HTML = 'file:///D:/ihclab/entrega/fuentes/journey.html'
const OUT = 'D:/ihclab/entrega/evidencias/15-user-journey.png'

const navegador = await chromium.launch({ executablePath: CHROME, headless: true })
const pagina = await navegador.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 2 })
await pagina.goto(HTML, { waitUntil: 'networkidle' })
await pagina.waitForTimeout(300)
await pagina.screenshot({ path: OUT, fullPage: true })
console.log('journey:', OUT)
await navegador.close()
