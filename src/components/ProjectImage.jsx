import { useEffect, useRef, useState } from 'react'
import { asset } from '../data/projects.js'
import { useMotion } from '../hooks/useMotion.jsx'

const INTERVAL = 3800

// Imagem do projeto. Se o projeto tiver mais de uma imagem (campo `images`),
// elas se alternam com um fade suave. Para quando sai da tela, quando a aba está
// escondida ou quando as animações estão desligadas.
export default function ProjectImage({ project, alt = '' }) {
  const list = project.images?.length > 1 ? project.images : null
  const { off } = useMotion()
  const [active, setActive] = useState(0)
  const [visible, setVisible] = useState(true)
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !list) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [list])

  useEffect(() => {
    if (!list || off || !visible) return
    const id = setInterval(() => {
      if (!document.hidden) setActive((a) => (a + 1) % list.length)
    }, INTERVAL)
    return () => clearInterval(id)
  }, [list, off, visible])

  // projeto com uma imagem só: continua simples
  if (!list) {
    return (
      <img className="parallax" src={asset(project.image)} alt={alt} loading="lazy" decoding="async" width="1440" height="900" />
    )
  }

  return (
    <span ref={ref} className="shots">
      {list.map((src, i) => (
        <img
          key={src}
          className={i === active ? 'is-on' : ''}
          src={asset(src)}
          alt={i === 0 ? alt : ''}
          aria-hidden={i === 0 ? undefined : true}
          loading="lazy"
          decoding="async"
          width="1440"
          height="900"
        />
      ))}
    </span>
  )
}
