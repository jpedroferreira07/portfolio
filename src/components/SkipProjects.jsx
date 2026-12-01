import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { ChevronsDown } from 'lucide-react'
import { useLang } from '../i18n/lang.js'
import { scrollToTarget } from '../motion/scroll.js'

// Botão discreto para quem não quer ver todos os projetos.
// Aparece quando a pessoa chega mais ou menos no meio da seção e some (subindo) quando ela sai.
export default function SkipProjects({ sectionRef }) {
  const { t } = useLang()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    let raf = 0
    const check = () => {
      raf = 0
      // no computador a seção fica presa dentro de um "pin-spacer": ele tem a altura total da rolagem
      const box = section.parentElement?.classList.contains('pin-spacer') ? section.parentElement : section
      const r = box.getBoundingClientRect()
      const total = Math.max(1, r.height - window.innerHeight)
      const done = -r.top / total // 0 = chegou no topo, 1 = chegou no fim
      setVisible(done > 0.4 && r.bottom > window.innerHeight * 0.6)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check)
    }
    check()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [sectionRef])

  // fora da seção: ela fica presa com transform, e isso faria o botão "fixo" seguir a seção em vez da janela
  return createPortal(
    <button
      type="button"
      className={`skip-work ${visible ? 'is-visible' : ''}`}
      onClick={() => scrollToTarget('experience')}
      tabIndex={visible ? 0 : -1}
      aria-hidden={visible ? undefined : 'true'}
    >
      <span>{t.projects.skip}</span>
      <ChevronsDown size={14} aria-hidden="true" />
    </button>,
    document.body,
  )
}
