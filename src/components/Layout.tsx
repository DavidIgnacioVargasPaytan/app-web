import { NavLink, Outlet } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Icon from './Icon'

function claseNav({ isActive }: { isActive: boolean }) {
  return isActive ? 'nav-enlace activo' : 'nav-enlace'
}

export default function Layout() {
  const { version, cambiarVersion, snackbar, cerrarSnackbar, reportes, borradorGuardado } = useApp()

  return (
    <div className="app">
      <a className="salto-contenido" href="#contenido">
        Ir al contenido
      </a>
      <header className="barra-superior">
        <div className="barra-contenido">
          <NavLink to="/" className="marca" aria-label="UNSA Campus, ir al inicio">
            <span className="marca-logo" aria-hidden="true">
              <Icon name="shield" size={22} />
            </span>
            <span className="marca-texto">
              <strong>UNSA Campus</strong>
              <small>Reportar hallazgo</small>
            </span>
          </NavLink>

          <nav className="nav-escritorio" aria-label="Navegación principal">
            <NavLink to="/" end className={claseNav}>
              <Icon name="home" size={18} /> Inicio
            </NavLink>
            <NavLink to="/reportar" className={claseNav}>
              <Icon name="plus" size={18} /> Reportar
            </NavLink>
            <NavLink to="/reportes" className={claseNav}>
              <Icon name="list" size={18} /> Mis reportes
              {reportes.length > 0 && <span className="contador">{reportes.length}</span>}
            </NavLink>
            {version === 'despues' && (
              <NavLink to="/ayuda" className={claseNav}>
                <Icon name="help" size={18} /> Ayuda
              </NavLink>
            )}
          </nav>

          <div className="selector-version" role="group" aria-label="Comparar versión de la app">
            <button
              type="button"
              className={version === 'antes' ? 'activo' : ''}
              aria-pressed={version === 'antes'}
              onClick={() => cambiarVersion('antes')}
            >
              Antes
            </button>
            <button
              type="button"
              className={version === 'despues' ? 'activo' : ''}
              aria-pressed={version === 'despues'}
              onClick={() => cambiarVersion('despues')}
            >
              Después
            </button>
          </div>
        </div>
        <div className="cinta-version" data-version={version}>
          {version === 'antes'
            ? 'Réplica fiel de la app Android (Laboratorio 05)'
            : 'Versión mejorada tras la evaluación heurística (Laboratorio 09)'}
          {borradorGuardado && version === 'despues' && (
            <span className="chip borrador">Borrador guardado</span>
          )}
        </div>
      </header>

      <main className="contenido" id="contenido">
        <Outlet />
      </main>

      <footer className="pie">
        <p>UNSA Campus · Interacción Humano Computador · Guía de Laboratorio 09</p>
        <p className="pie-nota">
          Proyecto migrado de Android (Kotlin + Jetpack Compose) a aplicación web responsive.
        </p>
      </footer>

      <nav className="nav-movil" aria-label="Navegación principal móvil">
        <NavLink to="/" end className={claseNav}>
          <Icon name="home" size={22} /> <span>Inicio</span>
        </NavLink>
        <NavLink to="/reportar" className={claseNav}>
          <Icon name="plus" size={22} /> <span>Reportar</span>
        </NavLink>
        <NavLink to="/reportes" className={claseNav}>
          <Icon name="list" size={22} /> <span>Reportes</span>
        </NavLink>
        {version === 'despues' && (
          <NavLink to="/ayuda" className={claseNav}>
            <Icon name="help" size={22} /> <span>Ayuda</span>
          </NavLink>
        )}
      </nav>

      {snackbar && (
        <div
          className={`snackbar ${snackbar.tipo}`}
          role={snackbar.tipo === 'error' ? 'alert' : 'status'}
          aria-live={snackbar.tipo === 'error' ? 'assertive' : 'polite'}
        >
          <span className="snackbar-icono" aria-hidden="true">
            <Icon
              name={snackbar.tipo === 'exito' ? 'check' : snackbar.tipo === 'error' ? 'alert' : 'info'}
              size={20}
            />
          </span>
          <span>{snackbar.mensaje}</span>
          <button type="button" className="boton-icono" onClick={cerrarSnackbar} aria-label="Cerrar aviso">
            <Icon name="close" size={18} />
          </button>
        </div>
      )}
    </div>
  )
}
