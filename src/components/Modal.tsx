import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import Icon from './Icon'

type ModalProps = {
  abierto: boolean
  titulo: string
  descripcion?: string
  children?: ReactNode
  onCerrar: () => void
}

export default function Modal({ abierto, titulo, descripcion, children, onCerrar }: ModalProps) {
  const referencia = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!abierto) return
    const manejarTecla = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape') onCerrar()
    }
    document.addEventListener('keydown', manejarTecla)
    referencia.current?.focus()
    return () => document.removeEventListener('keydown', manejarTecla)
  }, [abierto, onCerrar])

  if (!abierto) return null

  return (
    <div className="modal-fondo" onClick={onCerrar}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-titulo"
        tabIndex={-1}
        ref={referencia}
        onClick={(evento) => evento.stopPropagation()}
      >
        <div className="modal-encabezado">
          <h2 id="modal-titulo">{titulo}</h2>
          <button type="button" className="boton-icono" onClick={onCerrar} aria-label="Cerrar">
            <Icon name="close" size={20} />
          </button>
        </div>
        {descripcion && <p className="modal-descripcion">{descripcion}</p>}
        {children && <div className="modal-cuerpo">{children}</div>}
      </div>
    </div>
  )
}
