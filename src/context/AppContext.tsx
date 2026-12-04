import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import type { ReactNode } from 'react'
import type { Formulario, Reporte, Version } from '../types'
import { FORM_VACIO } from '../types'

type TipoSnackbar = 'exito' | 'error' | 'info' | 'advertencia'

type Snackbar = {
  id: number
  mensaje: string
  tipo: TipoSnackbar
}

type NuevoReporte = Omit<Reporte, 'codigo' | 'estado' | 'fecha'>

type AppContextValue = {
  version: Version
  cambiarVersion: (version: Version) => void
  form: Formulario
  actualizarForm: (patch: Partial<Formulario>) => void
  reiniciarForm: () => void
  reportes: Reporte[]
  ultimo: Reporte | null
  crearReporte: (datos: NuevoReporte) => Reporte
  borradorGuardado: boolean
  marcarBorrador: (valor: boolean) => void
  snackbar: Snackbar | null
  notificar: (mensaje: string, tipo?: TipoSnackbar) => void
  cerrarSnackbar: () => void
}

const CLAVES = {
  reportes: 'unsa_campus_reportes_v1',
  form: 'unsa_campus_form_v1',
  version: 'unsa_campus_version_v1',
  borrador: 'unsa_campus_borrador_v1',
}

const AppContext = createContext<AppContextValue | null>(null)

function leerJSON<T>(clave: string, respaldo: T): T {
  try {
    const valor = window.localStorage.getItem(clave)
    return valor ? (JSON.parse(valor) as T) : respaldo
  } catch {
    return respaldo
  }
}

function guardarJSON(clave: string, valor: unknown) {
  try {
    window.localStorage.setItem(clave, JSON.stringify(valor))
  } catch {
    /* almacenamiento lleno o no disponible */
  }
}

let contadorSnackbar = 0

export function AppProvider({ children }: { children: ReactNode }) {
  const [version, setVersion] = useState<Version>(() =>
    leerJSON<Version>(CLAVES.version, 'despues'),
  )
  const [form, setForm] = useState<Formulario>(() =>
    leerJSON<Formulario>(CLAVES.form, FORM_VACIO),
  )
  const [reportes, setReportes] = useState<Reporte[]>(() =>
    leerJSON<Reporte[]>(CLAVES.reportes, []),
  )
  const [borradorGuardado, setBorradorGuardado] = useState<boolean>(() =>
    leerJSON<boolean>(CLAVES.borrador, false),
  )
  const [ultimo, setUltimo] = useState<Reporte | null>(null)
  const [snackbar, setSnackbar] = useState<Snackbar | null>(null)

  useEffect(() => {
    guardarJSON(CLAVES.version, version)
  }, [version])

  useEffect(() => {
    guardarJSON(CLAVES.form, form)
  }, [form])

  useEffect(() => {
    guardarJSON(CLAVES.reportes, reportes)
  }, [reportes])

  useEffect(() => {
    guardarJSON(CLAVES.borrador, borradorGuardado)
  }, [borradorGuardado])

  useEffect(() => {
    if (!snackbar) return
    const temporizador = window.setTimeout(() => setSnackbar(null), 3600)
    return () => window.clearTimeout(temporizador)
  }, [snackbar])

  const cambiarVersion = useCallback((nueva: Version) => {
    setVersion(nueva)
  }, [])

  const actualizarForm = useCallback((patch: Partial<Formulario>) => {
    setForm((actual) => ({ ...actual, ...patch }))
  }, [])

  const reiniciarForm = useCallback(() => {
    setForm(FORM_VACIO)
  }, [])

  const notificar = useCallback((mensaje: string, tipo: TipoSnackbar = 'info') => {
    contadorSnackbar += 1
    setSnackbar({ id: contadorSnackbar, mensaje, tipo })
  }, [])

  const cerrarSnackbar = useCallback(() => setSnackbar(null), [])

  const crearReporte = useCallback(
    (datos: NuevoReporte): Reporte => {
      const maximos = reportes
        .map((r) => Number.parseInt(r.codigo.replace(/\D/g, ''), 10))
        .filter((n) => !Number.isNaN(n))
      const siguiente = maximos.length > 0 ? Math.max(...maximos) + 1 : 4821
      const nuevo: Reporte = {
        ...datos,
        codigo: `OBJ-${siguiente}`,
        estado: 'Registrado',
        fecha: new Date().toISOString(),
      }
      setReportes((actual) => [nuevo, ...actual])
      setUltimo(nuevo)
      return nuevo
    },
    [reportes],
  )

  const marcarBorrador = useCallback((valor: boolean) => {
    setBorradorGuardado(valor)
  }, [])

  const value = useMemo<AppContextValue>(
    () => ({
      version,
      cambiarVersion,
      form,
      actualizarForm,
      reiniciarForm,
      reportes,
      ultimo,
      crearReporte,
      borradorGuardado,
      marcarBorrador,
      snackbar,
      notificar,
      cerrarSnackbar,
    }),
    [
      version,
      cambiarVersion,
      form,
      actualizarForm,
      reiniciarForm,
      reportes,
      ultimo,
      crearReporte,
      borradorGuardado,
      marcarBorrador,
      snackbar,
      notificar,
      cerrarSnackbar,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp(): AppContextValue {
  const contexto = useContext(AppContext)
  if (!contexto) {
    throw new Error('useApp debe usarse dentro de AppProvider')
  }
  return contexto
}
