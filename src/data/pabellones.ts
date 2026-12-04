export type Zona = {
  etiqueta: string
  claves: string[]
  vigilancia: string
}

export const ZONAS: Zona[] = [
  { etiqueta: 'Pabellón A', claves: ['pabellon a', 'pabellón a', 'aula a'], vigilancia: 'Vigilancia Pabellón A' },
  { etiqueta: 'Pabellón B', claves: ['pabellon b', 'pabellón b', 'aula b'], vigilancia: 'Vigilancia Pabellón B' },
  { etiqueta: 'Pabellón C', claves: ['pabellon c', 'pabellón c', 'aula c'], vigilancia: 'Vigilancia Pabellón C' },
  { etiqueta: 'Pabellón D', claves: ['pabellon d', 'pabellón d', 'aula d'], vigilancia: 'Vigilancia Pabellón D' },
  { etiqueta: 'Biblioteca', claves: ['biblioteca'], vigilancia: 'Vigilancia Biblioteca Central' },
  { etiqueta: 'Comedor universitario', claves: ['comedor', 'cafeteria', 'cafetería'], vigilancia: 'Vigilancia del Comedor' },
  { etiqueta: 'Laboratorios', claves: ['laboratorio', 'lab'], vigilancia: 'Vigilancia de Laboratorios' },
  { etiqueta: 'Estadio / Patio', claves: ['estadio', 'patio', 'cancha'], vigilancia: 'Vigilancia de Áreas Deportivas' },
]

export const SUGERENCIAS_UBICACION = [
  'Aula 205 – Pabellón B',
  'Laboratorio 3 – Pabellón A',
  'Biblioteca Central – 2.º piso',
  'Comedor universitario – mesas',
  'Estadio universitario – tribuna',
]

function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
}

export function vigilanciaSugerida(ubicacion: string): string | null {
  const texto = normalizar(ubicacion)
  if (texto.length < 5) return null
  const zona = ZONAS.find((z) => z.claves.some((clave) => texto.includes(normalizar(clave))))
  return zona ? zona.vigilancia : null
}

export function ubicacionSemanticaValida(ubicacion: string): boolean {
  const texto = normalizar(ubicacion)
  if (texto.length < 5) return false
  const tieneLetra = /[a-z]/.test(texto)
  const tieneNumero = /\d/.test(texto)
  const esZonaConocida = ZONAS.some((z) => z.claves.some((clave) => texto.includes(normalizar(clave))))
  return tieneLetra && (tieneNumero || esZonaConocida)
}

export function sugerenciasUbicacion(ubicacion: string): string[] {
  const texto = normalizar(ubicacion)
  if (texto.length < 2) return SUGERENCIAS_UBICACION.slice(0, 4)
  return SUGERENCIAS_UBICACION.filter((s) => normalizar(s).includes(texto)).slice(0, 4)
}
