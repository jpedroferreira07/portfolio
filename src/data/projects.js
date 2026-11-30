// Projetos do portfólio.
//
// Cada projeto fica em um arquivo de src/data/projetos/ e a ordem em que aparecem
// no site é a da lista abaixo. Para adicionar um projeto: coloque a imagem em
// public/work/, crie o arquivo (copie um existente e preencha os dois idiomas) e
// inclua na lista.
//
// Campos principais:
//   status: 'live' (site no GitHub Pages ou similar), 'code' (só o repositório) ou 'demo'
//   live / app / repo: links do site, do aplicativo (opcional) e do repositório
//   image / images: imagem principal (images: lista que se alterna, opcional)
//   screens: capturas de tela (src + legenda pt/en; center: true centraliza o recorte)
//   video: vídeo de demonstração (src, poster e captions opcionais)
//   pt / en: title, area, summary, context, purpose, highlights (funcionalidades), how
//            (como funciona), tools (ferramentas), practices (metodologia e práticas),
//            role (meu papel) e challenges (desafios). Tudo é opcional, menos
//            title, area, summary e context: as seções vazias não aparecem.
// O botão principal abre `live`; se não houver, a `demo`; se também não houver, o `repo`.

import intelligent from './projetos/intelligent.js'
import tosaindo from './projetos/tosaindo.js'
import foiisso from './projetos/foiisso.js'
import pizzaria from './projetos/pizzaria.js'
import pokemons from './projetos/pokemons.js'
import conversor from './projetos/conversor.js'
import zenkai from './projetos/zenkai.js'
import labtech from './projetos/labtech.js'
import bombas from './projetos/bombas.js'
import pkz from './projetos/pkz.js'

export const projects = [intelligent, tosaindo, pkz, foiisso, pizzaria, pokemons, labtech, conversor, zenkai, bombas]

// Caminho de arquivos em public/ respeitando o base do Vite
export const asset = (path) => (/^https?:\/\//.test(path) ? path : `${import.meta.env.BASE_URL}${path}`)

// Link principal do projeto: o site (GitHub Pages) quando existir, senão a demo, senão o repositório
export const projectUrl = (p) => p.live || (p.demo ? asset(p.demo) : p.repo)

// Texto do botão principal, de acordo com o tipo de link
export const projectLabel = (p, t) => (p.live ? t.projects.openLive : p.demo ? t.projects.open : t.projects.openRepo)
