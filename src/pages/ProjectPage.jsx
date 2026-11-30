import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, ChevronDown } from 'lucide-react'
import { localePath, useLang } from '../i18n/lang.js'
import { asset, projectLabel, projects, projectUrl } from '../data/projects.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import { useMotion } from '../hooks/useMotion.jsx'
import { gsap } from '../motion/gsap.js'
import StatusTag from '../components/StatusTag.jsx'
import Reveal from '../components/Reveal.jsx'
import HoloFrame from '../components/HoloFrame.jsx'
import Lightbox from '../components/Lightbox.jsx'
import ProjectImage from '../components/ProjectImage.jsx'
import NotFound from './NotFound.jsx'

// Uma seção da página: rótulo à esquerda e conteúdo à direita
function Block({ label, children }) {
  return (
    <section className="grid proj-grid proj-sec">
      <h2 className="label">{label}</h2>
      <div className="col">{children}</div>
    </section>
  )
}

// Botão "Código" com vários repositórios: abre uma lista de links
function CodeMenu({ label, repos, lang, newTab }) {
  const [open, setOpen] = useState(false)
  return (
    <div
      className="code-menu"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      <button type="button" className="btn ghost" aria-expanded={open} aria-haspopup="true" onClick={() => setOpen((o) => !o)}>
        {label}
        <ChevronDown size={16} aria-hidden="true" className={open ? 'flip' : ''} />
      </button>
      {open && (
        <ul className="code-list">
          {repos.map((r) => (
            <li key={r.url}>
              <a href={r.url} target="_blank" rel="noopener noreferrer">
                {r[lang]}
                <ArrowUpRight size={14} aria-hidden="true" />
                <span className="sr-only">{newTab}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default function ProjectPage() {
  const { slug } = useParams()
  const { lang, t } = useLang()
  const { off } = useMotion()
  const ref = useRef(null)
  const [zoom, setZoom] = useState(null)
  const project = projects.find((p) => p.slug === slug)

  // guarda qual projeto está aberto, para o voltar do navegador cair no card certo
  useEffect(() => {
    try {
      sessionStorage.setItem('lastProject', slug)
    } catch {
      // sem armazenamento, segue sem lembrar
    }
  }, [slug])
  const tx = project?.[lang]

  usePageMeta({
    title: tx ? `${tx.title} - ${t.metaTitle}` : t.metaTitle,
    description: tx?.summary ?? t.metaDesc,
    lang: t.htmlLang,
  })

  useLayoutEffect(() => {
    if (off || !project) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.05 })
      tl.from('.proj-title', { y: 36, autoAlpha: 0, duration: 0.9, ease: 'power3.out' })
        .from('.proj-head > :not(.proj-title)', { y: 20, autoAlpha: 0, duration: 0.7, ease: 'power3.out', stagger: 0.08 }, '-=0.5')
      gsap.from('.proj-shot', {
        y: 80,
        autoAlpha: 0,
        scale: 0.94,
        duration: 1.3,
        ease: 'power4.out',
        delay: 0.3,
      })
    }, ref)
    return () => ctx.revert()
  }, [off, lang, project])

  if (!project) return <NotFound />

  return (
    <article ref={ref} className="proj">
      <div className="wrap">
        <Link className="back" to={localePath(lang, '/')} state={{ scrollTo: 'projects', project: slug }}>
          <ArrowLeft size={16} aria-hidden="true" /> {t.project.back}
        </Link>

        <header className="proj-head">
          <p className="label">{tx.area}</p>
          <h1 className="proj-title">
            {tx.title}
          </h1>
          <p className="proj-sum">{tx.summary}</p>
          <div className="proj-actions">
            <a className="btn" href={projectUrl(project)} target="_blank" rel="noopener noreferrer">
              {projectLabel(project, t)}
              <ArrowUpRight size={16} aria-hidden="true" />
              <span className="sr-only">{t.contact.newTab}</span>
            </a>
            {project.app && (
              <a className="btn ghost" href={project.app} target="_blank" rel="noopener noreferrer">
                {t.projects.openApp}
                <ArrowUpRight size={16} aria-hidden="true" />
                <span className="sr-only">{t.contact.newTab}</span>
              </a>
            )}
            {project.guide && (
              <a className="btn ghost" href={project.guide} target="_blank" rel="noopener noreferrer">
                {t.projects.openGuide}
                <ArrowUpRight size={16} aria-hidden="true" />
                <span className="sr-only">{t.contact.newTab}</span>
              </a>
            )}
            {project.links?.map((l) => (
              <a key={l.url} className="btn ghost" href={l.url} target="_blank" rel="noopener noreferrer">
                {l[lang]}
                <ArrowUpRight size={16} aria-hidden="true" />
                <span className="sr-only">{t.contact.newTab}</span>
              </a>
            ))}
            {project.repos ? (
              <CodeMenu label={t.projects.code} repos={project.repos} lang={lang} newTab={t.contact.newTab} />
            ) : (
              project.repo &&
              project.repo !== projectUrl(project) && (
                <a className="btn ghost" href={project.repo} target="_blank" rel="noopener noreferrer">
                  {t.projects.code}
                  <span className="sr-only">{t.contact.newTab}</span>
                </a>
              )
            )}
            <StatusTag status={project.status} />
          </div>
          {project.status === 'demo' && <p className="note">{t.project.demoNote}</p>}
        </header>

        <div className="proj-shot">
          <a href={projectUrl(project)} target="_blank" rel="noopener noreferrer" tabIndex={-1}>
            <HoloFrame max={5}>
              <ProjectImage project={project} alt={tx.title} />
            </HoloFrame>
          </a>
        </div>

        <Block label={t.project.about}>
          <p className="lede">{tx.context}</p>
        </Block>

        {tx.purpose && (
          <Block label={t.project.purpose}>
            <p className="body">{tx.purpose}</p>
          </Block>
        )}

        {tx.highlights?.length > 0 && (
          <Block label={t.project.highlights}>
            <ol className="hl">
              {tx.highlights.map((h, i) => (
                <Reveal as="li" key={h} delay={i * 60}>
                  <span className="hl-n">{String(i + 1).padStart(2, '0')}</span>
                  <span>{h}</span>
                </Reveal>
              ))}
            </ol>
          </Block>
        )}

        {tx.how?.length > 0 && (
          <Block label={t.project.how}>
            <ol className="hl">
              {tx.how.map((h, i) => (
                <li key={h}>
                  <span className="hl-n">{String(i + 1).padStart(2, '0')}</span>
                  <span>{h}</span>
                </li>
              ))}
            </ol>
          </Block>
        )}

        {tx.tools?.length > 0 && (
          <Block label={t.project.tools}>
            <dl className="tools">
              {tx.tools.map((g2) => (
                <div key={g2.name}>
                  <dt>{g2.name}</dt>
                  <dd>{g2.items}</dd>
                </div>
              ))}
            </dl>
          </Block>
        )}

        {tx.practices?.length > 0 && (
          <Block label={t.project.practices}>
            <ul className="bl">
              {tx.practices.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </Block>
        )}

        {tx.role && (
          <Block label={t.project.role}>
            <p className="body">{tx.role}</p>
          </Block>
        )}

        {tx.challenges && (
          <Block label={t.project.challenges}>
            <p className="body">{tx.challenges}</p>
          </Block>
        )}

        {tx.nextSteps?.length > 0 && (
          <Block label={t.project.nextSteps}>
            <ul className="bl">
              {tx.nextSteps.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </Block>
        )}

        {project.screens?.length > 0 && (
          <Block label={t.project.screens}>
            <ul className="shots-grid">
              {project.screens.map((sc, i) => (
                <li key={sc.src}>
                  <button
                    type="button"
                    className={`shot-btn${sc.center ? ' center' : ''}`}
                    onClick={() => setZoom(i)}
                    aria-label={`${t.project.enlarge}: ${sc[lang]}`}
                  >
                    <img src={asset(sc.src)} alt={sc[lang]} loading="lazy" decoding="async" width="1440" height="900" />
                  </button>
                </li>
              ))}
            </ul>
            <Lightbox
              items={project.screens.map((sc) => ({ src: asset(sc.src), caption: sc[lang] }))}
              index={zoom}
              onClose={() => setZoom(null)}
              onChange={setZoom}
              labels={{ enlarge: t.project.enlarge, close: t.project.close, prev: t.project.prevImage, next: t.project.nextImage }}
            />
          </Block>
        )}

        <Block label={t.project.stack}>
          <ul className="pills">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </Block>

        {project.video && (
          <Block label={t.project.demo}>
            <video
              key={project.slug}
              className="proj-video"
              controls
              preload="metadata"
              playsInline
              crossOrigin="anonymous"
              poster={project.video.poster ? asset(project.video.poster) : undefined}
            >
              <source src={asset(project.video.src)} type="video/mp4" />
              {project.video.captions && (
                <track kind="subtitles" srcLang="pt-BR" label="Português" src={asset(project.video.captions)} default />
              )}
              {t.project.videoNote}
            </video>
          </Block>
        )}
      </div>
    </article>
  )
}
