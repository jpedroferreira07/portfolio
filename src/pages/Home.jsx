import { useEffect } from 'react'
import { useLocation, useNavigate, useNavigationType } from 'react-router-dom'
import { useLang } from '../i18n/lang.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import { scrollToProject, scrollToTarget } from '../motion/scroll.js'
import Hero from '../sections/Hero.jsx'
import Featured from '../sections/Featured.jsx'
import Experience from '../sections/Experience.jsx'
import Contact from '../sections/Contact.jsx'

export default function Home() {
  const { t } = useLang()
  const { state, pathname } = useLocation()
  const navigate = useNavigate()
  const navType = useNavigationType()

  usePageMeta({ title: t.metaTitle, description: t.metaDesc, lang: t.htmlLang })

  // Veio de outra página pedindo para rolar até uma seção
  useEffect(() => {
    const id = state?.scrollTo
    if (!id) return
    // espera a página nova aparecer embaixo da cortina e então rola
    const timer = setTimeout(() => {
      // vindo de um projeto: volta para o card dele, e não para o começo da seção
      if (!(id === 'projects' && state.project && scrollToProject(state.project))) scrollToTarget(id, { immediate: true })
      try {
        sessionStorage.removeItem('lastProject')
      } catch {
        // sem armazenamento, segue sem lembrar
      }
      navigate(pathname, { replace: true, state: null })
    }, 60)
    return () => clearTimeout(timer)
  }, [state, pathname, navigate])

  // Botão de voltar do navegador: também volta para o card do projeto que estava aberto
  useEffect(() => {
    if (navType !== 'POP' || state?.scrollTo) return
    let slug = null
    try {
      slug = sessionStorage.getItem('lastProject')
      sessionStorage.removeItem('lastProject')
    } catch {
      // sem armazenamento, segue do começo
    }
    if (!slug) return
    const timer = setTimeout(() => scrollToProject(slug), 80)
    return () => clearTimeout(timer)
    // só na chegada à página
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <>
      <Hero />
      <Featured />
      <Experience />
      <Contact />
    </>
  )
}
