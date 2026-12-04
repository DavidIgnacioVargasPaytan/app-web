import { chromium } from 'playwright-core'

const BASE = process.env.BASE_URL || 'http://localhost:4173/'
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const ICONO = 'D:/ihclab/entrega/app-web/public/icons/icon-512.png'
const RUTAS = ['/', '/reportar', '/resumen', '/confirmacion', '/reportes', '/ayuda']

const navegador = await chromium.launch({ executablePath: CHROME, headless: true })
const contexto = await navegador.newContext({ locale: 'es-PE' })
const pagina = await contexto.newPage()
pagina.setDefaultTimeout(12000)

const erroresConsola = []
pagina.on('pageerror', (error) => erroresConsola.push(`pageerror: ${error.message}`))
pagina.on('console', (mensaje) => {
  if (mensaje.type() === 'error') erroresConsola.push(`console: ${mensaje.text()}`)
})

async function ir(ruta) {
  await pagina.goto(`${BASE}#${ruta}`, { waitUntil: 'networkidle' })
}

async function sinDesbordamientoHorizontal(etiqueta) {
  const resultado = await pagina.evaluate(() => ({
    scroll: document.documentElement.scrollWidth,
    ancho: window.innerWidth,
  }))
  const ok = resultado.scroll <= resultado.ancho + 1
  console.log(`${ok ? 'OK ' : 'FALLA'} sin scroll horizontal [${etiqueta}] ${resultado.scroll}/${resultado.ancho}`)
  return ok
}

let correcto = true

try {
  await pagina.goto(BASE, { waitUntil: 'networkidle' })
  await pagina.evaluate(() => window.localStorage.clear())
  await pagina.reload({ waitUntil: 'networkidle' })

  // Recorrido responsive en escritorio y móvil
  for (const tamano of [
    { nombre: 'escritorio', width: 1280, height: 900 },
    { nombre: 'móvil', width: 390, height: 844 },
    { nombre: 'móvil pequeño', width: 320, height: 720 },
  ]) {
    await pagina.setViewportSize({ width: tamano.width, height: tamano.height })
    for (const ruta of RUTAS) {
      await ir(ruta)
      await pagina.waitForTimeout(150)
      const ok = await sinDesbordamientoHorizontal(`${tamano.nombre} ${ruta}`)
      correcto = correcto && ok
    }
  }

  // Diferencia de validación antes/después
  await pagina.setViewportSize({ width: 1280, height: 900 })
  await ir('/')
  await pagina.locator('.selector-version').getByRole('button', { name: 'Antes' }).click()
  await ir('/reportar')
  await pagina.locator('input[type="file"]').setInputFiles(ICONO)
  await pagina.locator('.opcion-tipo', { hasText: 'Llaves' }).click()
  await pagina.locator('#ubicacion').fill('aaaaa')
  await pagina.locator('input[type="checkbox"]').last().check()
  const antesHabilitado = await pagina.getByRole('button', { name: /Revisar reporte/ }).isEnabled()
  console.log(`${antesHabilitado ? 'OK ' : 'FALLA'} versión antes acepta "aaaaa" (botón habilitado)`)
  correcto = correcto && antesHabilitado

  await pagina.locator('.selector-version').getByRole('button', { name: 'Después' }).click()
  await pagina.waitForTimeout(300)
  const despuesHabilitado = await pagina.getByRole('button', { name: /Revisar reporte/ }).isEnabled()
  const errorVisible = await pagina.locator('#error-ubicacion').isVisible()
  console.log(`${!despuesHabilitado && errorVisible ? 'OK ' : 'FALLA'} versión después rechaza "aaaaa" (botón deshabilitado + error)`)
  correcto = correcto && !despuesHabilitado && errorVisible

  // Prevención de doble envío
  await pagina.evaluate(() => window.localStorage.clear())
  await pagina.reload({ waitUntil: 'networkidle' })
  await ir('/reportar')
  await pagina.locator('input[type="file"]').setInputFiles(ICONO)
  await pagina.locator('.opcion-tipo', { hasText: 'Documento' }).click()
  await pagina.locator('#ubicacion').fill('Aula 101 – Pabellón A')
  await pagina.locator('input[type="checkbox"]').last().check()
  await pagina.getByRole('button', { name: /Revisar reporte/ }).click()
  await pagina.getByRole('heading', { name: 'Revisar reporte' }).waitFor()
  const botonEnviar = pagina.getByRole('button', { name: /Confirmar y enviar/ })
  await botonEnviar.click()
  await botonEnviar.click({ force: true }).catch(() => {})
  await pagina.getByRole('heading', { name: /Reporte enviado/ }).waitFor()
  await ir('/reportes')
  const total = await pagina.locator('.tarjeta-reporte').count()
  console.log(`${total === 1 ? 'OK ' : 'FALLA'} doble toque genera un solo reporte (total=${total})`)
  correcto = correcto && total === 1

  if (erroresConsola.length === 0) {
    console.log('OK  sin errores de consola ni excepciones')
  } else {
    console.log('FALLA errores de consola:')
    erroresConsola.forEach((error) => console.log('   -', error))
    correcto = false
  }
} catch (error) {
  console.error('ERROR en verificación:', error)
  correcto = false
} finally {
  await navegador.close()
}

console.log(correcto ? '\nRESULTADO: verificación satisfactoria' : '\nRESULTADO: hay fallos')
process.exitCode = correcto ? 0 : 1
