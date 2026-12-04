import type { Formulario, Version } from './types'
import { ubicacionSemanticaValida, vigilanciaSugerida } from './data/pabellones'

export function esUbicacionValida(ubicacion: string, version: Version): boolean {
  const valor = ubicacion.trim()
  if (version === 'antes') {
    return valor.length >= 5
  }
  return ubicacionSemanticaValida(valor)
}

export function camposFaltantes(form: Formulario, version: Version): string[] {
  const faltantes: string[] = []
  if (!form.foto) faltantes.push('foto')
  if (form.tipo.trim().length === 0) faltantes.push('tipo')
  if (!esUbicacionValida(form.ubicacion, version)) faltantes.push('ubicación')
  if (!form.confirma) faltantes.push('confirmar entrega')
  return faltantes
}

export function hayDatos(form: Formulario): boolean {
  return (
    form.foto ||
    form.fotoNombre.trim().length > 0 ||
    form.tipo.trim().length > 0 ||
    form.ubicacion.trim().length > 0 ||
    form.nota.trim().length > 0 ||
    form.confirma
  )
}

export function vigilanciaDe(form: Formulario): string {
  return vigilanciaSugerida(form.ubicacion) ?? 'Vigilancia central'
}

export function formatearFecha(iso: string): string {
  try {
    return new Date(iso).toLocaleString('es-PE', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return iso
  }
}
