export type Version = 'antes' | 'despues'

export type Reporte = {
  codigo: string
  tipo: string
  ubicacion: string
  nota: string
  vigilancia: string
  estado: string
  fecha: string
}

export type Formulario = {
  foto: boolean
  fotoNombre: string
  tipo: string
  ubicacion: string
  nota: string
  confirma: boolean
}

export const FORM_VACIO: Formulario = {
  foto: false,
  fotoNombre: '',
  tipo: '',
  ubicacion: '',
  nota: '',
  confirma: false,
}

export const TIPOS_OBJETO = [
  'Electrónico',
  'Documento',
  'Mochila / Bolso',
  'Llaves',
  'Prenda de vestir',
  'Otro',
] as const
