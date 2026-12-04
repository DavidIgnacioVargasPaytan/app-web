import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Icon from '../components/Icon'

const PREGUNTAS = [
  {
    pregunta: '¿Cómo reporto un objeto que encontré?',
    respuesta:
      'Entra a “Reportar”, agrega una foto, elige el tipo de objeto, escribe la ubicación y confirma que lo entregarás en vigilancia. Al finalizar recibirás un código OBJ-XXXX.',
  },
  {
    pregunta: '¿Qué hago con el código de entrega?',
    respuesta:
      'Preséntalo en el módulo de vigilancia indicado junto con el objeto. El personal registrará la entrega y el objeto quedará resguardado para su dueño.',
  },
  {
    pregunta: '¿Puedo guardar un reporte a medias?',
    respuesta:
      'Sí. Usa “Guardar borrador” en el formulario. El borrador queda almacenado en este dispositivo y puedes continuarlo desde el Inicio.',
  },
  {
    pregunta: '¿Qué pasa si no tengo conexión al enviar?',
    respuesta:
      'La aplicación conserva tus datos y muestra un aviso. Puedes reintentar el envío o guardar el reporte como borrador para hacerlo más tarde.',
  },
  {
    pregunta: '¿Dónde encuentro mis reportes anteriores?',
    respuesta:
      'En “Mis reportes”. Puedes buscar por código, tipo o ubicación y filtrar por tipo de objeto.',
  },
]

export default function AyudaScreen() {
  const { version } = useApp()

  if (version === 'antes') {
    return (
      <div className="pagina">
        <section className="estado-vacio">
          <span className="estado-vacio-icono">
            <Icon name="help" size={34} />
          </span>
          <h1>Ayuda no disponible en la versión original</h1>
          <p>
            La documentación de uso se incorporó como mejora en la versión “Después”, a partir
            del hallazgo de la heurística 10 de Nielsen.
          </p>
          <Link to="/" className="boton primario">
            <Icon name="home" size={18} /> Volver al inicio
          </Link>
        </section>
      </div>
    )
  }

  return (
    <div className="pagina">
      <div className="cabecera-pantalla">
        <div>
          <span className="etiqueta">
            <Icon name="help" size={16} /> Ayuda y documentación
          </span>
          <h1>¿Cómo podemos ayudarte?</h1>
          <p className="subtitulo">Guía rápida y preguntas frecuentes sobre el uso de UNSA Campus.</p>
        </div>
      </div>

      <section className="guia-pasos" aria-label="Guía rápida">
        <article>
          <span className="guia-numero">1</span>
          <h2>Reporta</h2>
          <p>Completa foto, tipo y ubicación. El sistema sugiere la vigilancia más cercana.</p>
        </article>
        <article>
          <span className="guia-numero">2</span>
          <h2>Revisa</h2>
          <p>Verifica los datos en el resumen y corrige lo necesario antes de enviar.</p>
        </article>
        <article>
          <span className="guia-numero">3</span>
          <h2>Entrega</h2>
          <p>Lleva el objeto a vigilancia y presenta tu código OBJ-XXXX.</p>
        </article>
      </section>

      <section className="seccion" aria-label="Preguntas frecuentes">
        <div className="seccion-encabezado">
          <h2>Preguntas frecuentes</h2>
        </div>
        <div className="faq">
          {PREGUNTAS.map((item) => (
            <details key={item.pregunta} className="faq-item">
              <summary>
                <span>{item.pregunta}</span>
                <Icon name="plus" size={18} />
              </summary>
              <p>{item.respuesta}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="panel-informativo">
        <Icon name="info" size={22} />
        <div>
          <h2>¿Necesitas más ayuda?</h2>
          <p>
            Acércate al módulo de vigilancia central del campus o escribe a
            bienestar.universitario@unsa.edu.pe. Horario de atención: lunes a viernes, 8:00 a 17:00.
          </p>
        </div>
      </section>
    </div>
  )
}
