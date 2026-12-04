import { useEffect, useRef, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { camposFaltantes, vigilanciaDe } from '../logica'
import Icon from '../components/Icon'

export default function ResumenScreen() {
  const { version, form, crearReporte, marcarBorrador, notificar } = useApp()
  const navegar = useNavigate()
  const [enviando, setEnviando] = useState(false)
  const [errorEnvio, setErrorEnvio] = useState(false)
  const [simularSinConexion, setSimularSinConexion] = useState(false)
  const temporizador = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (temporizador.current) window.clearTimeout(temporizador.current)
    }
  }, [])

  const faltantes = camposFaltantes(form, version)
  if (faltantes.length > 0) {
    return <Navigate to="/reportar" replace />
  }

  function enviar() {
    if (enviando) return
    setErrorEnvio(false)
    setEnviando(true)
    temporizador.current = window.setTimeout(() => {
      setEnviando(false)
      if (simularSinConexion) {
        setErrorEnvio(true)
        notificar('No se pudo enviar el reporte. Sin conexión.', 'error')
        return
      }
      crearReporte({
        tipo: form.tipo,
        ubicacion: form.ubicacion.trim(),
        nota: form.nota.trim(),
        vigilancia: vigilanciaDe(form),
      })
      marcarBorrador(false)
      navegar('/confirmacion')
    }, 1500)
  }

  function guardarComoBorrador() {
    marcarBorrador(true)
    notificar('Borrador guardado. Puedes continuarlo desde el Inicio.', 'exito')
    navegar('/')
  }

  return (
    <div className="pagina">
      <div className="cabecera-pantalla">
        <button type="button" className="boton-volver" onClick={() => navegar('/reportar')} aria-label="Volver al formulario">
          <Icon name="back" size={22} />
        </button>
        <div>
          <p className="pasos">Paso 2 de 2</p>
          <h1>Revisar reporte</h1>
          <p className="subtitulo">Verifica que los datos sean correctos antes de enviar.</p>
        </div>
      </div>

      <div className="barra-progreso" aria-hidden="true">
        <span className="activo" />
        <span className="activo" />
      </div>

      <div className="resumen-grid">
        <section className="tarjeta-resumen" aria-label="Datos del reporte">
          <div className="resumen-foto">
            <Icon name="camera" size={30} />
            <div>
              <strong>{form.fotoNombre || 'Foto del objeto'}</strong>
              <span>{form.foto ? 'Foto cargada' : 'Sin foto'}</span>
            </div>
            {form.foto && (
              <span className="chip exito">
                <Icon name="check" size={16} /> Lista
              </span>
            )}
          </div>

          <dl className="lista-datos">
            <div>
              <dt>Tipo de objeto</dt>
              <dd>{form.tipo}</dd>
            </div>
            <div>
              <dt>Ubicación</dt>
              <dd>{form.ubicacion}</dd>
            </div>
            <div>
              <dt>Vigilancia sugerida</dt>
              <dd>{vigilanciaDe(form)}</dd>
            </div>
            <div>
              <dt>Nota adicional</dt>
              <dd>{form.nota.trim() || 'Sin nota adicional'}</dd>
            </div>
            <div>
              <dt>Compromiso de entrega</dt>
              <dd>
                <span className="chip exito">
                  <Icon name="check" size={15} /> Confirmado
                </span>
              </dd>
            </div>
          </dl>

          <button type="button" className="enlace" onClick={() => navegar('/reportar')}>
            <Icon name="edit" size={16} /> Editar datos
          </button>
        </section>

        <aside className="tarjeta-lateral" aria-label="Antes de enviar">
          <h2>Antes de enviar</h2>
          <ul className="lista-consejos">
            <li>
              <Icon name="check" size={18} /> Revisa que la ubicación sea la correcta.
            </li>
            <li>
              <Icon name="check" size={18} /> Lleva el objeto a la vigilancia indicada.
            </li>
            <li>
              <Icon name="check" size={18} /> Guarda el código que recibirás al finalizar.
            </li>
          </ul>

          <label className="casilla simulacion">
            <input
              type="checkbox"
              checked={simularSinConexion}
              onChange={(evento) => setSimularSinConexion(evento.target.checked)}
            />
            <span>
              <strong>Simular falla de conexión</strong>
              <small>Para demostrar la recuperación de errores.</small>
            </span>
          </label>
        </aside>
      </div>

      {errorEnvio && (
        <div className="banner-error" role="alert">
          <Icon name="alert" size={22} />
          <div>
            <strong>No se pudo enviar el reporte. Sin conexión.</strong>
            <p>Tus datos están guardados. Reintenta o guárdalo como borrador.</p>
          </div>
          <div className="banner-error-acciones">
            <button type="button" className="boton secundario" onClick={guardarComoBorrador}>
              Guardar como borrador
            </button>
          </div>
        </div>
      )}

      {enviando && (
        <div className="estado-envio" role="status" aria-live="polite">
          <div className="indicador-progreso" aria-hidden="true">
            <span />
          </div>
          <p>Enviando reporte… No cierres esta pantalla.</p>
        </div>
      )}

      <div className="acciones-formulario">
        <button type="button" className="boton secundario" onClick={() => navegar('/reportar')}>
          <Icon name="back" size={18} /> Editar
        </button>
        <button
          type="button"
          className="boton primario"
          onClick={enviar}
          disabled={enviando}
        >
          {enviando ? 'Enviando…' : errorEnvio ? 'Reintentar' : 'Confirmar y enviar'}
          {!enviando && <Icon name="send" size={18} />}
        </button>
      </div>
    </div>
  )
}
