import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { camposFaltantes, esUbicacionValida, hayDatos } from '../logica'
import { vigilanciaSugerida, sugerenciasUbicacion } from '../data/pabellones'
import { TIPOS_OBJETO } from '../types'
import Icon from '../components/Icon'
import Modal from '../components/Modal'

export default function ReportarScreen() {
  const {
    version,
    form,
    actualizarForm,
    reiniciarForm,
    marcarBorrador,
    notificar,
  } = useApp()
  const navegar = useNavigate()
  const inputFoto = useRef<HTMLInputElement>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [dialogo, setDialogo] = useState(false)

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview)
    }
  }, [preview])

  const faltantes = camposFaltantes(form, version)
  const errorUbicacion = form.ubicacion.trim().length > 0 && !esUbicacionValida(form.ubicacion, version)
  const vigilancia = vigilanciaSugerida(form.ubicacion)
  const sugerencias = version === 'despues' ? sugerenciasUbicacion(form.ubicacion) : []

  function seleccionarFoto(evento: React.ChangeEvent<HTMLInputElement>) {
    const archivo = evento.target.files?.[0]
    if (!archivo) return
    if (preview) URL.revokeObjectURL(preview)
    setPreview(URL.createObjectURL(archivo))
    actualizarForm({ foto: true, fotoNombre: archivo.name })
    notificar('Foto cargada correctamente', 'exito')
  }

  function quitarFoto() {
    if (preview) URL.revokeObjectURL(preview)
    setPreview(null)
    actualizarForm({ foto: false, fotoNombre: '' })
    if (inputFoto.current) inputFoto.current.value = ''
  }

  function intentarSalir() {
    if (hayDatos(form)) {
      setDialogo(true)
      return
    }
    navegar('/')
  }

  function descartar() {
    reiniciarForm()
    setDialogo(false)
    notificar('Reporte descartado', 'info')
    navegar('/')
  }

  function guardarBorrador() {
    if (!hayDatos(form)) {
      notificar('Aún no hay datos para guardar. Completa algún campo.', 'advertencia')
      return
    }
    marcarBorrador(true)
    notificar('Borrador guardado. Puedes continuarlo desde el Inicio.', 'exito')
    navegar('/')
  }

  function revisar() {
    if (faltantes.length > 0) {
      notificar('Completa los datos que faltan antes de revisar el reporte.', 'advertencia')
      return
    }
    navegar('/resumen')
  }

  return (
    <div className="pagina">
      <div className="cabecera-pantalla">
        <button type="button" className="boton-volver" onClick={intentarSalir} aria-label="Volver al inicio">
          <Icon name="back" size={22} />
        </button>
        <div>
          <p className="pasos">Paso 1 de 2</p>
          <h1>Reportar hallazgo</h1>
          <p className="subtitulo">Cuéntanos qué encontraste y dónde lo hallaste.</p>
        </div>
      </div>

      <div className="barra-progreso" aria-hidden="true">
        <span className="activo" />
        <span />
      </div>

      <div className="formulario">
        <section className="bloque" aria-labelledby="titulo-foto">
          <div className="bloque-encabezado">
            <h2 id="titulo-foto">1. Foto del objeto</h2>
            <span className="texto-ayuda">Opcional, pero recomendada</span>
          </div>
          <div
            className={`zona-foto ${form.foto ? 'cargada' : ''}`}
            onClick={() => inputFoto.current?.click()}
            onKeyDown={(evento) => {
              if (evento.key === 'Enter' || evento.key === ' ') {
                evento.preventDefault()
                inputFoto.current?.click()
              }
            }}
            role="button"
            tabIndex={0}
            aria-label="Subir foto del objeto encontrado"
          >
            {preview ? (
              <img src={preview} alt="Vista previa del objeto encontrado" className="foto-preview" />
            ) : (
              <span className="zona-foto-icono">
                <Icon name="camera" size={34} />
              </span>
            )}
            <div className="zona-foto-texto">
              <strong>{form.foto ? 'Foto cargada' : 'Toca para tomar o subir una foto'}</strong>
              <span>{form.fotoNombre || 'JPG, PNG o cámara del dispositivo'}</span>
            </div>
            {form.foto && (
              <span className="chip exito">
                <Icon name="check" size={16} /> Foto cargada
              </span>
            )}
          </div>
          <input
            ref={inputFoto}
            type="file"
            accept="image/*"
            capture="environment"
            className="solo-lectores"
            onChange={seleccionarFoto}
            tabIndex={-1}
            aria-hidden="true"
          />
          {form.foto && (
            <button type="button" className="enlace-peligro" onClick={quitarFoto}>
              <Icon name="trash" size={16} /> Quitar foto
            </button>
          )}
        </section>

        <fieldset className="bloque">
          <div className="bloque-encabezado">
            <legend id="titulo-tipo">2. Tipo de objeto</legend>
            <span className="texto-ayuda">Elige una opción</span>
          </div>
          <div className="grid-tipos" role="radiogroup" aria-labelledby="titulo-tipo">
            {TIPOS_OBJETO.map((tipo) => {
              const activo = form.tipo === tipo
              return (
                <label key={tipo} className={`opcion-tipo ${activo ? 'activa' : ''}`}>
                  <input
                    type="radio"
                    name="tipo"
                    value={tipo}
                    checked={activo}
                    onChange={() => actualizarForm({ tipo })}
                  />
                  <span className="opcion-punto" aria-hidden="true" />
                  <span>{tipo}</span>
                </label>
              )
            })}
          </div>
        </fieldset>

        <section className="bloque" aria-labelledby="titulo-ubicacion">
          <div className="bloque-encabezado">
            <h2 id="titulo-ubicacion">3. Ubicación donde lo encontraste</h2>
            <span className="texto-ayuda">Aula, pabellón o zona</span>
          </div>
          <label htmlFor="ubicacion" className="etiqueta-campo">
            Ubicación (aula / pabellón)
          </label>
          <input
            id="ubicacion"
            type="text"
            className={`campo ${errorUbicacion ? 'con-error' : ''}`}
            placeholder="Ej.: Aula 205 – Pabellón B"
            value={form.ubicacion}
            onChange={(evento) => actualizarForm({ ubicacion: evento.target.value })}
            aria-invalid={errorUbicacion}
            aria-describedby={errorUbicacion ? 'error-ubicacion' : undefined}
            autoComplete="off"
          />
          {errorUbicacion && (
            <p id="error-ubicacion" className="mensaje-error">
              <Icon name="alert" size={16} />
              {version === 'antes'
                ? 'Escribe al menos 5 caracteres, por ejemplo: Aula 205 – Pabellón B'
                : 'Indica una zona reconocible, por ejemplo: Aula 205 – Pabellón B o Biblioteca Central'}
            </p>
          )}

          {version === 'despues' && sugerencias.length > 0 && (
            <div className="sugerencias">
              <span className="sugerencias-titulo">Sugerencias:</span>
              <div className="sugerencias-lista">
                {sugerencias.map((sugerencia) => (
                  <button
                    key={sugerencia}
                    type="button"
                    className="chip sugerencia"
                    onClick={() => actualizarForm({ ubicacion: sugerencia })}
                  >
                    <Icon name="location" size={15} /> {sugerencia}
                  </button>
                ))}
              </div>
            </div>
          )}

          {vigilancia && (
            <div className="tarjeta-sugerencia" role="status">
              <Icon name="shield" size={22} />
              <div>
                <strong>Vigilancia sugerida</strong>
                <span>{vigilancia}</span>
              </div>
            </div>
          )}
        </section>

        <section className="bloque" aria-labelledby="titulo-nota">
          <div className="bloque-encabezado">
            <h2 id="titulo-nota">4. Nota adicional</h2>
            <span className="texto-ayuda">Opcional</span>
          </div>
          <label htmlFor="nota" className="etiqueta-campo">
            Describe detalles que ayuden a identificarlo
          </label>
          <textarea
            id="nota"
            className="campo area"
            rows={3}
            placeholder="Ej.: Mochila azul con correas negras, junto a la puerta del aula."
            value={form.nota}
            onChange={(evento) => actualizarForm({ nota: evento.target.value })}
            maxLength={280}
          />
          <span className="contador-caracteres">{form.nota.length}/280</span>
        </section>

        <section className="bloque">
          <label className="casilla">
            <input
              type="checkbox"
              checked={form.confirma}
              onChange={(evento) => actualizarForm({ confirma: evento.target.checked })}
            />
            <span>
              <strong>Entregaré el objeto en vigilancia</strong>
              <small>Me comprometo a llevarlo al módulo indicado.</small>
            </span>
          </label>
        </section>

        <div className="resumen-faltantes" role="status" aria-live="polite">
          {faltantes.length === 0 ? (
            <span className="completo">
              <Icon name="check" size={18} /> Todo listo para revisar tu reporte
            </span>
          ) : (
            <span className="pendiente">
              <Icon name="info" size={18} /> Falta: {faltantes.join(', ')}
            </span>
          )}
        </div>

        <div className="acciones-formulario">
          <button type="button" className="boton secundario" onClick={guardarBorrador}>
            <Icon name="save" size={18} /> Guardar borrador
          </button>
          <button
            type="button"
            className="boton primario"
            onClick={revisar}
            disabled={faltantes.length > 0}
          >
            Revisar reporte <Icon name="arrowRight" size={18} />
          </button>
        </div>
      </div>

      <Modal
        abierto={dialogo}
        titulo="¿Descartar el reporte?"
        descripcion="Si sales ahora, los datos que escribiste se perderán. Puedes guardarlos como borrador para continuar después."
        onCerrar={() => setDialogo(false)}
      >
        <div className="modal-acciones">
          <button type="button" className="boton secundario" onClick={() => setDialogo(false)}>
            Seguir editando
          </button>
          <button
            type="button"
            className="boton secundario"
            onClick={() => {
              setDialogo(false)
              guardarBorrador()
            }}
          >
            Guardar borrador
          </button>
          <button type="button" className="boton peligro" onClick={descartar}>
            Descartar
          </button>
        </div>
      </Modal>
    </div>
  )
}
