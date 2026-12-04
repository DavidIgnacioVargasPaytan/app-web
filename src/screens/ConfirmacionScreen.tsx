import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { formatearFecha } from '../logica'
import Icon from '../components/Icon'

export default function ConfirmacionScreen() {
  const { ultimo, reiniciarForm } = useApp()

  useEffect(() => {
    reiniciarForm()
  }, [reiniciarForm])

  if (!ultimo) {
    return (
      <div className="pagina">
        <section className="estado-vacio">
          <span className="estado-vacio-icono">
            <Icon name="info" size={34} />
          </span>
          <h1>No hay un reporte reciente</h1>
          <p>Aún no se ha enviado un reporte en esta sesión.</p>
          <Link to="/reportar" className="boton primario">
            <Icon name="plus" size={18} /> Reportar hallazgo
          </Link>
        </section>
      </div>
    )
  }

  return (
    <div className="pagina">
      <section className="confirmacion">
        <span className="confirmacion-icono">
          <Icon name="check" size={44} />
        </span>
        <h1>¡Reporte enviado!</h1>
        <p className="subtitulo">Tu hallazgo quedó registrado correctamente.</p>

        <div className="codigo-entrega">
          <span className="codigo-etiqueta">Código de entrega</span>
          <strong className="codigo-valor">{ultimo.codigo}</strong>
          <span className="codigo-nota">Preséntalo en vigilancia al entregar el objeto.</span>
        </div>

        <dl className="detalle-confirmacion">
          <div>
            <dt>Objeto</dt>
            <dd>{ultimo.tipo}</dd>
          </div>
          <div>
            <dt>Ubicación</dt>
            <dd>{ultimo.ubicacion}</dd>
          </div>
          <div>
            <dt>Punto de entrega</dt>
            <dd>{ultimo.vigilancia}</dd>
          </div>
          <div>
            <dt>Fecha y hora</dt>
            <dd>{formatearFecha(ultimo.fecha)}</dd>
          </div>
          <div>
            <dt>Estado</dt>
            <dd>
              <span className="chip exito">
                <Icon name="check" size={15} /> {ultimo.estado}
              </span>
            </dd>
          </div>
        </dl>

        <div className="acciones-formulario centradas">
          <Link to="/reportes" className="boton primario">
            <Icon name="list" size={18} /> Ver mis reportes
          </Link>
          <Link to="/" className="boton secundario">
            <Icon name="home" size={18} /> Volver al inicio
          </Link>
        </div>
      </section>
    </div>
  )
}
