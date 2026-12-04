import { Link, useNavigate, useParams } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { formatearFecha } from '../logica'
import Icon from '../components/Icon'

export default function DetalleScreen() {
  const { codigo } = useParams<{ codigo: string }>()
  const { reportes } = useApp()
  const navegar = useNavigate()
  const reporte = reportes.find((item) => item.codigo === codigo)

  if (!reporte) {
    return (
      <div className="pagina">
        <section className="estado-vacio">
          <span className="estado-vacio-icono">
            <Icon name="alert" size={34} />
          </span>
          <h1>Reporte no encontrado</h1>
          <p>El código {codigo} no existe o fue eliminado.</p>
          <Link to="/reportes" className="boton primario">
            <Icon name="list" size={18} /> Volver a mis reportes
          </Link>
        </section>
      </div>
    )
  }

  return (
    <div className="pagina">
      <div className="cabecera-pantalla">
        <button type="button" className="boton-volver" onClick={() => navegar('/reportes')} aria-label="Volver a mis reportes">
          <Icon name="back" size={22} />
        </button>
        <div>
          <p className="pasos">Detalle del reporte</p>
          <h1>{reporte.codigo}</h1>
          <p className="subtitulo">{reporte.tipo}</p>
        </div>
        <span className="chip exito">
          <Icon name="check" size={15} /> {reporte.estado}
        </span>
      </div>

      <div className="resumen-grid">
        <section className="tarjeta-resumen" aria-label="Datos del reporte">
          <div className="resumen-foto">
            <Icon name="camera" size={30} />
            <div>
              <strong>Registro fotográfico</strong>
              <span>{reporte.tipo}</span>
            </div>
          </div>

          <dl className="lista-datos">
            <div>
              <dt>Código de entrega</dt>
              <dd>
                <span className="codigo-mini grande">{reporte.codigo}</span>
              </dd>
            </div>
            <div>
              <dt>Tipo de objeto</dt>
              <dd>{reporte.tipo}</dd>
            </div>
            <div>
              <dt>Ubicación</dt>
              <dd>{reporte.ubicacion}</dd>
            </div>
            <div>
              <dt>Punto de entrega</dt>
              <dd>{reporte.vigilancia}</dd>
            </div>
            <div>
              <dt>Nota adicional</dt>
              <dd>{reporte.nota || 'Sin nota adicional'}</dd>
            </div>
            <div>
              <dt>Fecha y hora</dt>
              <dd>{formatearFecha(reporte.fecha)}</dd>
            </div>
          </dl>
        </section>

        <aside className="tarjeta-lateral">
          <h2>¿Qué sigue?</h2>
          <ul className="lista-consejos">
            <li>
              <Icon name="location" size={18} /> Acércate a {reporte.vigilancia}.
            </li>
            <li>
              <Icon name="shield" size={18} /> Presenta el código {reporte.codigo}.
            </li>
            <li>
              <Icon name="check" size={18} /> El objeto quedará resguardado para su dueño.
            </li>
          </ul>
          <Link to="/reportes" className="boton secundario">
            <Icon name="back" size={18} /> Volver a mis reportes
          </Link>
        </aside>
      </div>
    </div>
  )
}
