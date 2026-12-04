import { chromium } from 'playwright-core'
import { mkdirSync } from 'node:fs'
import path from 'node:path'

const BASE = process.env.BASE_URL || 'http://localhost:4173/'
const OUT = process.env.OUT_DIR || 'D:/ihclab/entrega/evidencias'
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const ICONO = 'D:/ihclab/entrega/app-web/public/icons/icon-512.png'

mkdirSync(OUT, { recursive: true })

const navegador = await chromium.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--force-color-profile=srgb'],
})
const contexto = await navegador.newContext({
  viewport: { width: 1280, height: 900 },
  deviceScaleFactor: 1,
  locale: 'es-PE',
})
const pagina = await contexto.newPage()
pagina.setDefaultTimeout(15000)

async function captura(nombre, fullPage = true) {
  await pagina.waitForTimeout(350)
  await pagina.screenshot({ path: path.join(OUT, nombre), fullPage })
  console.log('captura:', nombre)
}

async function ir(ruta) {
  await pagina.goto(`${BASE}#${ruta}`, { waitUntil: 'networkidle' })
}

async function rellenarFormulario(ubicacion = 'Aula 205 – Pabellón B', nota = 'Mochila azul con correas negras.') {
  await ir('/reportar')
  await pagina.locator('input[type="file"]').setInputFiles(ICONO)
  await pagina.locator('.opcion-tipo', { hasText: 'Mochila / Bolso' }).click()
  await pagina.locator('#ubicacion').fill(ubicacion)
  await pagina.locator('#nota').fill(nota)
  await pagina.locator('input[type="checkbox"]').last().check()
}

try {
  // Estado limpio
  await pagina.goto(BASE, { waitUntil: 'networkidle' })
  await pagina.evaluate(() => window.localStorage.clear())
  await pagina.reload({ waitUntil: 'networkidle' })

  // Flujo principal (versión después por defecto)
  await pagina.waitForSelector('.hero')
  await captura('01-inicio-despues.png')

  await pagina.locator('.hero').getByRole('link', { name: /Reportar hallazgo/ }).click()
  await pagina.locator('input[type="file"]').setInputFiles(ICONO)
  await pagina.locator('.opcion-tipo', { hasText: 'Mochila / Bolso' }).click()
  await pagina.locator('#ubicacion').fill('Aula 205 – Pabellón B')
  await pagina.locator('#nota').fill('Mochila azul con correas negras, junto a la puerta.')
  await pagina.locator('input[type="checkbox"]').last().check()
  await captura('02-formulario-despues.png')

  await pagina.getByRole('button', { name: /Revisar reporte/ }).click()
  await pagina.getByRole('heading', { name: 'Revisar reporte' }).waitFor()
  await captura('03-resumen-despues.png')

  await pagina.getByRole('button', { name: /Confirmar y enviar/ }).click()
  await pagina.getByRole('heading', { name: /Reporte enviado/ }).waitFor()
  await captura('04-confirmacion-despues.png')

  await pagina.getByRole('link', { name: /Ver mis reportes/ }).click()
  await pagina.getByRole('heading', { name: 'Mis reportes' }).waitFor()
  await captura('05-mis-reportes-despues.png')

  await pagina.locator('.tarjeta-reporte').first().click()
  await pagina.getByText('Detalle del reporte').waitFor()
  await captura('06-detalle-despues.png')

  await ir('/ayuda')
  await pagina.getByRole('heading', { name: /Cómo podemos ayudarte/ }).waitFor()
  await captura('07-ayuda-despues.png')

  // Error de envío (recuperación)
  await rellenarFormulario('Biblioteca Central – 2.º piso', 'Cuaderno con apuntes de cálculo.')
  await pagina.getByRole('button', { name: /Revisar reporte/ }).click()
  await pagina.getByRole('heading', { name: 'Revisar reporte' }).waitFor()
  await pagina.locator('.simulacion input[type="checkbox"]').check()
  await pagina.getByRole('button', { name: /Confirmar y enviar/ }).click()
  await pagina.locator('.banner-error').waitFor()
  await captura('08-error-envio.png')

  // Versión antes
  await ir('/')
  await pagina.locator('.selector-version').getByRole('button', { name: 'Antes' }).click()
  await pagina.waitForTimeout(300)
  await captura('09-inicio-antes.png')

  await ir('/reportes')
  await pagina.getByRole('heading', { name: 'Mis reportes' }).waitFor()
  await captura('10-mis-reportes-antes.png')

  await ir('/ayuda')
  await pagina.getByText(/Ayuda no disponible/).waitFor()
  await captura('11-ayuda-antes.png')

  // Vista móvil (versión después)
  await pagina.locator('.selector-version').getByRole('button', { name: 'Después' }).click()
  await pagina.setViewportSize({ width: 390, height: 844 })
  await ir('/')
  await captura('12-inicio-movil.png')
  await ir('/reportar')
  await captura('13-formulario-movil.png')
  await ir('/reportes')
  await captura('14-mis-reportes-movil.png')

  console.log('OK: capturas generadas en', OUT)
} catch (error) {
  console.error('ERROR en capturas:', error)
  process.exitCode = 1
} finally {
  await navegador.close()
}
