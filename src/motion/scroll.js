import { ScrollTrigger } from './gsap.js'
import { projects } from '../data/projects.js'

// Rolagem até uma seção usando a rolagem nativa do navegador (leve e sem travar).

const OFFSET = 96 // espaço para o menu flutuante

// target: 'top', o id de uma seção ou um elemento
export function scrollToTarget(target, { immediate = false } = {}) {
  const behavior = immediate || document.documentElement.dataset.motion === 'off' ? 'auto' : 'smooth'
  if (target === 'top') {
    window.scrollTo({ top: 0, behavior })
    return
  }
  const el = typeof target === 'string' ? document.getElementById(target) : target
  if (!el) return
  const top = el.getBoundingClientRect().top + window.scrollY - OFFSET
  window.scrollTo({ top: Math.max(0, top), behavior })
}

// Volta para a lista de projetos já no card do projeto pedido (e não no início da seção).
// No computador, a seção fica presa na tela e o card depende do ponto da rolagem;
// no celular, os cards ficam um embaixo do outro.
export function scrollToProject(slug) {
  const i = projects.findIndex((p) => p.slug === slug)
  if (i < 0) return false
  const go = () => {
    const st = ScrollTrigger.getAll().find((x) => x.pin)
    if (st && projects.length > 1) {
      const last = projects.length - 1
      window.scrollTo(0, Math.round(st.start + (i / last) * (st.end - st.start)))
      return
    }
    const slide = document.querySelectorAll('.work-slide')[i]
    if (slide) window.scrollTo(0, slide.getBoundingClientRect().top + window.scrollY - 110)
  }
  go()
  // as imagens e fontes mudam a altura da página um pouco depois: confirma a posição
  setTimeout(go, 400)
  return true
}
