import { chromium } from 'playwright-core'

const BASE = 'http://localhost:4173/'
const OUT = 'D:/ihclab/entrega/evidencias'
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'

const navegador = await chromium.launch({ executablePath: CHROME, headless: true })
const pagina = await navegador.newPage({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  locale: 'es-PE',
})
pagina.setDefaultTimeout(12000)

await pagina.goto(BASE, { waitUntil: 'networkidle' })
await pagina.evaluate(() => {
  window.localStorage.clear()
  window.localStorage.setItem('unsa_campus_version_v1', '"despues"')
  window.localStorage.setItem(
    'unsa_campus_reportes_v1',
    JSON.stringify([
      {
        codigo: 'OBJ-4821',
        tipo: 'Mochila / Bolso',
        ubicacion: 'Aula 205 – Pabellón B',
        nota: 'Mochila azul con correas negras.',
        vigilancia: 'Vigilancia Pabellón B',
        estado: 'Registrado',
        fecha: new Date().toISOString(),
      },
    ]),
  )
})
await pagina.reload({ waitUntil: 'networkidle' })

await pagina.goto(`${BASE}#/`, { waitUntil: 'networkidle' })
await pagina.waitForTimeout(300)
await pagina.screenshot({ path: `${OUT}/12-inicio-movil.png` })
console.log('12-inicio-movil.png')

await pagina.goto(`${BASE}#/reportar`, { waitUntil: 'networkidle' })
await pagina.waitForTimeout(300)
await pagina.screenshot({ path: `${OUT}/13-formulario-movil.png` })
console.log('13-formulario-movil.png')

await pagina.goto(`${BASE}#/reportes`, { waitUntil: 'networkidle' })
await pagina.waitForTimeout(300)
await pagina.screenshot({ path: `${OUT}/14-mis-reportes-movil.png` })
console.log('14-mis-reportes-movil.png')

await navegador.close()
