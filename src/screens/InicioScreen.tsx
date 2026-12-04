import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Icon from '../components/Icon'

export default function InicioScreen() {
  const { version, reportes, borradorGuardado, notificar } = useApp()

  return (
    <div className="pagina">
      <section className="hero">
        <div className="hero-texto">
          <span className="etiqueta">Campus universitario</span>
          <h1>
            ¿Encontraste un objeto? <span>Devuélvelo en minutos.</span>
          </h1>
          <p>
            Registra el hallazgo, indica dónde lo encontraste y obtén un código de entrega
            para llevarlo a vigilancia. Sin filas y sin cargarlo todo el día.
          </p>
          <div className="acciones-hero">
            <Link to="/reportar" className="boton primario grande">
              <Icon name="plus" size={20} /> Reportar hallazgo
            </Link>
            <Link to="/reportes" className="boton secundario grande">
              <Icon name="list" size={20} /> Ver mis reportes
            </Link>
          </div>
        </div>

        <div className="hero-pasos" aria-label="Cómo funciona">
          <p className="hero-pasos-titulo">Así de simple</p>
          <ol>
            <li>
              <span className="paso-numero">1</span>
              <div>
                <strong>Describe el objeto</strong>
                <p>Foto, tipo y ubicación exacta.</p>
              </div>
            </li>
            <li>
              <span className="paso-numero">2</span>
              <div>
                <strong>Revisa y confirma</strong>
                <p>Verifica los datos antes de enviar.</p>
              </div>
            </li>
            <li>
              <span className="paso-numero">3</span>
              <div>
                <strong>Recibe tu código</strong>
                <p>Preséntalo en vigilancia para entregarlo.</p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="estadisticas" aria-label="Resumen">
        <div className="estadistica">
          <span className="estadistica-icono azul">
            <Icon name="flag" size={22} />
          </span>
          <div>
            <strong>{reportes.length}</strong>
            <p>Reportes enviados</p>
          </div>
        </div>
        <div className="estadistica">
          <span className="estadistica-icono verde">
            <Icon name="shield" size={22} />
          </span>
          <div>
            <strong>3 min</strong>
            <p>Duración promedio</p>
          </div>
        </div>
        <div className="estadistica">
          <span className="estadistica-icono ambar">
            <Icon name="save" size={22} />
          </span>
          <div>
            <strong>{borradorGuardado ? '1' : '0'}</strong>
            <p>Borrador guardado</p>
          </div>
        </div>
      </section>

      <section className="seccion">
        <div className="seccion-encabezado">
          <h2>Módulos del campus</h2>
          <p>Accede rápido a las funciones principales.</p>
        </div>
        <div className="grid-modulos">
          <Link to="/reportar" className="tarjeta-modulo destacado">
            <span className="modulo-icono">
              <Icon name="plus" size={24} />
            </span>
            <div>
              <h3>Reportar hallazgo</h3>
              <p>Registra un objeto encontrado y obtén tu código.</p>
            </div>
            <Icon name="arrowRight" size={20} className="modulo-flecha" />
          </Link>

          <Link to="/reportes" className="tarjeta-modulo">
            <span className="modulo-icono">
              <Icon name="list" size={24} />
            </span>
            <div>
              <h3>Mis reportes</h3>
              <p>Consulta el estado de los objetos que reportaste.</p>
            </div>
            {borradorGuardado && <span className="chip borrador">1 borrador</span>}
            <Icon name="arrowRight" size={20} className="modulo-flecha" />
          </Link>

          <button
            type="button"
            className="tarjeta-modulo"
            onClick={() => notificar('Este módulo estará disponible en una siguiente versión')}
          >
            <span className="modulo-icono">
              <Icon name="clock" size={24} />
            </span>
            <div>
              <h3>Horarios y trámites</h3>
              <p>Próximamente disponible en el campus digital.</p>
            </div>
            <span className="chip suave">Pronto</span>
          </button>
        </div>
      </section>

      {version === 'despues' ? (
        <section className="panel-mejoras">
          <div className="panel-mejoras-texto">
            <span className="etiqueta clara">
              <Icon name="sparkles" size={16} /> Versión mejorada
            </span>
            <h2>Novedades tras la evaluación de usabilidad</h2>
            <p>
              Esta versión aplica las mejoras surgidas de la evaluación heurística y de las
              pruebas con usuarios, manteniendo el mismo flujo de la app original.
            </p>
            <Link to="/ayuda" className="boton claro">
              <Icon name="help" size={18} /> Ver guía y preguntas frecuentes
            </Link>
          </div>
          <ul className="panel-mejoras-lista">
            <li>
              <Icon name="save" size={18} /> Borrador y reportes guardados en el dispositivo.
            </li>
            <li>
              <Icon name="search" size={18} /> Búsqueda y filtros en “Mis reportes”.
            </li>
            <li>
              <Icon name="location" size={18} /> Validación más precisa de la ubicación.
            </li>
            <li>
              <Icon name="help" size={18} /> Ayuda y documentación accesibles.
            </li>
          </ul>
        </section>
      ) : (
        <section className="panel-informativo">
          <Icon name="info" size={22} />
          <div>
            <h2>Estás viendo la versión original</h2>
            <p>
              Esta es la réplica fiel de la app Android documentada en el Laboratorio 05.
              Cambia a <strong>“Después”</strong> en la barra superior para ver las mejoras
              implementadas en el Laboratorio 09.
            </p>
          </div>
        </section>
      )}
    </div>
  )
}
