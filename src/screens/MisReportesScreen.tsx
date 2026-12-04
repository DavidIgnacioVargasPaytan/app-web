import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { formatearFecha } from '../logica'
import { TIPOS_OBJETO } from '../types'
import Icon from '../components/Icon'

export default function MisReportesScreen() {
  const { version, reportes } = useApp()
  const navegar = useNavigate()
  const [busqueda, setBusqueda] = useState('')
  const [filtro, setFiltro] = useState<string>('Todos')

  const texto = busqueda.trim().toLowerCase()
  const filtrados = reportes.filter((reporte) => {
    const coincideTexto =
      texto.length === 0 ||
      [reporte.codigo, reporte.tipo, reporte.ubicacion, reporte.nota, reporte.vigilancia]
        .join(' ')
        .toLowerCase()
        .includes(texto)
    const coincideTipo = filtro === 'Todos' || reporte.tipo === filtro
    return coincideTexto && coincideTipo
  })

  return (
    <div className="pagina">
      <div className="cabecera-pantalla">
        <button type="button" className="boton-volver" onClick={() => navegar('/')} aria-label="Volver al inicio">
          <Icon name="back" size={22} />
        </button>
        <div>
          <h1>Mis reportes</h1>
          <p className="subtitulo">Consulta los objetos que has reportado.</p>
        </div>
        <Link to="/reportar" className="boton primario compacto">
          <Icon name="plus" size={18} /> Reportar
        </Link>
      </div>

      {version === 'despues' && reportes.length > 0 && (
        <section className="herramientas-reportes" aria-label="Buscar y filtrar reportes">
          <div className="buscador">
            <Icon name="search" size={20} />
            <label htmlFor="buscar-reporte" className="solo-lectores">
              Buscar reporte
            </label>
            <input
              id="buscar-reporte"
              type="search"
              placeholder="Buscar por código, tipo o ubicación…"
              value={busqueda}
              onChange={(evento) => setBusqueda(evento.target.value)}
            />
            {busqueda && (
              <button
                type="button"
                className="boton-icono"
                onClick={() => setBusqueda('')}
                aria-label="Limpiar búsqueda"
              >
                <Icon name="close" size={18} />
              </button>
            )}
          </div>
          <div className="filtros" role="group" aria-label="Filtrar por tipo de objeto">
            <button
              type="button"
              className={`chip filtro ${filtro === 'Todos' ? 'activo' : ''}`}
              aria-pressed={filtro === 'Todos'}
              onClick={() => setFiltro('Todos')}
            >
              Todos
            </button>
            {TIPOS_OBJETO.map((tipo) => (
              <button
                key={tipo}
                type="button"
                className={`chip filtro ${filtro === tipo ? 'activo' : ''}`}
                aria-pressed={filtro === tipo}
                onClick={() => setFiltro(tipo)}
              >
                {tipo}
              </button>
            ))}
          </div>
          <p className="resultado-conteo">
            {filtrados.length} de {reportes.length} reportes
          </p>
        </section>
      )}

      {reportes.length === 0 ? (
        <section className="estado-vacio">
          <span className="estado-vacio-icono">
            <Icon name="flag" size={34} />
          </span>
          <h2>Aún no tienes reportes</h2>
          <p>Cuando reportes un objeto hallado, aparecerá aquí con su código de entrega.</p>
          <Link to="/reportar" className="boton primario">
            <Icon name="plus" size={18} /> Reportar hallazgo
          </Link>
        </section>
      ) : filtrados.length === 0 ? (
        <section className="estado-vacio">
          <span className="estado-vacio-icono">
            <Icon name="search" size={34} />
          </span>
          <h2>Sin resultados</h2>
          <p>No encontramos reportes con “{busqueda}”. Prueba con otro término o filtro.</p>
          <button
            type="button"
            className="boton secundario"
            onClick={() => {
              setBusqueda('')
              setFiltro('Todos')
            }}
          >
            Limpiar filtros
          </button>
        </section>
      ) : (
        <ul className="lista-reportes">
          {filtrados.map((reporte) => (
            <li key={reporte.codigo}>
              <Link to={`/detalle/${reporte.codigo}`} className="tarjeta-reporte">
                <span className="reporte-icono">
                  <Icon name="flag" size={22} />
                </span>
                <div className="reporte-cuerpo">
                  <div className="reporte-fila">
                    <strong>{reporte.tipo}</strong>
                    <span className="chip exito">
                      <Icon name="check" size={14} /> {reporte.estado}
                    </span>
                  </div>
                  <p className="reporte-ubicacion">
                    <Icon name="location" size={15} /> {reporte.ubicacion}
                  </p>
                  <p className="reporte-meta">
                    <span className="codigo-mini">{reporte.codigo}</span>
                    <span>{formatearFecha(reporte.fecha)}</span>
                  </p>
                </div>
                <Icon name="arrowRight" size={18} className="modulo-flecha" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
