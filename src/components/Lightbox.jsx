import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

// Imagem ampliada em uma janela (<dialog>): fecha com Esc, clique fora ou no X,
// e troca de imagem com as setas do teclado ou os botões.
export default function Lightbox({ items, index, onClose, onChange, labels }) {
  const ref = useRef(null)
  const open = index !== null
  const item = open ? items[index] : null

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  const go = (dir) => onChange((index + dir + items.length) % items.length)

  return (
    <dialog
      ref={ref}
      className="lb"
      aria-label={item?.caption ?? labels.enlarge}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(-1)
        if (e.key === 'ArrowRight') go(1)
      }}
    >
      {item && (
        <figure className="lb-fig">
          <img src={item.src} alt={item.caption} />
          <figcaption>
            {item.caption} <span className="lb-n">{index + 1} / {items.length}</span>
          </figcaption>
        </figure>
      )}
      <button type="button" className="lb-btn lb-close" onClick={onClose} aria-label={labels.close}>
        <X size={20} aria-hidden="true" />
      </button>
      {items.length > 1 && (
        <>
          <button type="button" className="lb-btn lb-prev" onClick={() => go(-1)} aria-label={labels.prev}>
            <ChevronLeft size={22} aria-hidden="true" />
          </button>
          <button type="button" className="lb-btn lb-next" onClick={() => go(1)} aria-label={labels.next}>
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        </>
      )}
    </dialog>
  )
}
