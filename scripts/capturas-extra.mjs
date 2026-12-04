import { chromium } from 'playwright-core'

const BASE = 'http://localhost:4173/'
const OUT = 'D:/ihclab/entrega/evidencias'
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const ICONO = 'D:/ihclab/entrega/app-web/public/icons/icon-512.png'

const navegador = await chromium.launch({ executablePath: CHROME, headless: true })
const pagina = await navegador.newPage({ viewport: { width: 1280, height: 1000 }, locale: 'es-PE' })
pagina.setDefaultTimeout(12000)

await pagina.goto(BASE, { waitUntil: 'networkidle' })
await pagina.evaluate(() => window.localStorage.clear())
await pagina.reload({ waitUntil: 'networkidle' })

await pagina.locator('.selector-version').getByRole('button', { name: 'Antes' }).click()
await pagina.goto(`${BASE}#/reportar`, { waitUntil: 'networkidle' })
await pagina.locator('input[type="file"]').setInputFiles(ICONO)
await pagina.locator('.opcion-tipo', { hasText: 'Llaves' }).click()
await pagina.locator('#ubicacion').fill('aaaaa')
await pagina.locator('input[type="checkbox"]').last().check()
await pagina.waitForTimeout(300)
await pagina.screenshot({ path: `${OUT}/16-validacion-antes.png`, fullPage: true })
console.log('16-validacion-antes.png')

await pagina.locator('.selector-version').getByRole('button', { name: 'Después' }).click()
await pagina.waitForTimeout(400)
await pagina.screenshot({ path: `${OUT}/17-validacion-despues.png`, fullPage: true })
console.log('17-validacion-despues.png')

await navegador.close()
