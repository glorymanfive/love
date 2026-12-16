import { motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check, ChevronDown } from 'lucide-react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { careerPath, profile, projects } from './portfolio'
import Creator from './Creator'

const EASE = [0.16, 1, 0.3, 1] as const

type WordSegment = { text: string; className?: string }

function WordsPullUp({ text, className = '', showAsterisk = false }: { text: string; className?: string; showAsterisk?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-8%' })
  const reduceMotion = useReducedMotion()
  const words = text.split(' ')

  return (
    <span ref={ref} className={`inline-flex flex-wrap ${className}`} aria-label={text}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="relative inline-block overflow-visible" aria-hidden="true">
          <motion.span
            className="inline-block"
            initial={reduceMotion ? false : { y: 20, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.75, delay: index * 0.08, ease: EASE }}
          >
            {word}
            {showAsterisk && index === words.length - 1 && (
              <sup className="absolute -right-[.3em] -top-[.65em] text-[.31em] font-normal">*</sup>
            )}
          </motion.span>
          {index < words.length - 1 && <span>&nbsp;</span>}
        </span>
      ))}
    </span>
  )
}

function WordsPullUpMultiStyle({ segments, className = '' }: { segments: WordSegment[]; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const reduceMotion = useReducedMotion()
  let wordIndex = 0

  return (
    <div ref={ref} className={`inline-flex flex-wrap justify-center ${className}`}>
      {segments.flatMap((segment) =>
        segment.text.split(' ').map((word) => {
          const index = wordIndex++
          return (
            <span key={`${word}-${index}`} className="overflow-hidden pr-[.28em] pb-[.08em]">
              <motion.span
                className={`inline-block ${segment.className ?? ''}`}
                initial={reduceMotion ? false : { y: 20, opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.72, delay: index * 0.08, ease: EASE }}
              >
                {word}
              </motion.span>
            </span>
          )
        }),
      )}
    </div>
  )
}

const yuyueSlides = Array.from({ length: 18 }, (_, index) => ({
  src: `/assets/yuyue/slide-${String(index + 1).padStart(2, '0')}.png`,
  alt: `社交软件项目案例第 ${index + 1} 页`,
}))

const matrixSlides = [
  { src: '/assets/matrix-power/frame-02.png', width: 1440, height: 4703, title: '项目背景与设计流程' },
  { src: '/assets/matrix-power/frame-03.png', width: 1440, height: 6499, title: '视觉规范与官网首页' },
  { src: '/assets/matrix-power/frame-04.png', width: 1440, height: 5198, title: 'AI 量化与 App 下载' },
  { src: '/assets/matrix-power/frame-05.png', width: 1440, height: 4679, title: '所有页面预览与结语' },
]

type Page = 'portfolio' | 'social-project' | 'web-project' | 'liantao-project'

function pageFromHash(): Page {
  if (window.location.hash === '#/projects/social-software') return 'social-project'
  if (window.location.hash === '#/projects/matrix-power') return 'web-project'
  if (window.location.hash === '#/projects/liantao-admin') return 'liantao-project'
  return 'portfolio'
}

const navigation = [
  ['首页', '#home', 'Home'],
  ['关于我', '#about', 'About'],
  ['项目经历', '#projects', 'Projects'],
  ['联系我', '#contact', 'Contact'],
]

const styles = [
  { id: 'classic', name: '经典光影' },
  { id: 'creator', name: '3D 创作者' },
] as const

type Style = typeof styles[number]['id']
const preferenceKey = 'wendy.portfolio.style'

function initialStyle(): Style {
  const param = new URLSearchParams(window.location.search).get('style')
  if (param === 'creator' || param === 'classic') return param
  try {
    return localStorage.getItem(preferenceKey) === 'creator' ? 'creator' : 'classic'
  } catch {
    return 'classic'
  }
}

function Navigation({ style, onChange }: { style: Style; onChange: (style: Style) => void }) {
  const creator = style === 'creator'
  const styleOptionsRef = useRef<HTMLDetailsElement>(null)
  const navItemClass = creator ? 'creator-nav-link' : 'flex min-h-11 items-center px-1.5 min-[360px]:px-2 text-[11px] text-[rgba(225,224,204,.76)] transition-colors duration-200 hover:text-[#E1E0CC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9eb2ff] focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:px-3 sm:text-xs md:text-sm'

  useEffect(() => {
    function closeStyleOptions(event: PointerEvent) {
      const options = styleOptionsRef.current
      if (options?.open && event.target instanceof Node && !options.contains(event.target)) {
        options.open = false
      }
    }

    document.addEventListener('pointerdown', closeStyleOptions)
    return () => document.removeEventListener('pointerdown', closeStyleOptions)
  }, [])

  return (
    <nav
      aria-label="主导航"
      className={creator ? 'creator-nav' : 'fixed left-1/2 top-0 z-50 -translate-x-1/2 rounded-b-2xl border-x border-b border-white/10 bg-black/90 px-2 backdrop-blur-md sm:px-3 md:rounded-b-3xl md:px-7'}
    >
      <ul className={creator ? 'flex items-center justify-between whitespace-nowrap' : 'flex items-center gap-1 whitespace-nowrap sm:gap-2 md:gap-5 lg:gap-8'}>
        {navigation.map(([label, href, english]) => (
          <li key={label}>
            <a
              className={navItemClass}
              href={href}
            >
              {creator ? (
                <>
                  <span className="sm:hidden">{label}</span>
                  <span className="hidden sm:inline">{english}</span>
                </>
              ) : label}
            </a>
          </li>
        ))}
        <li>
          <details
            ref={styleOptionsRef}
            className="group relative"
            onBlur={(event) => {
              if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false
            }}
            onKeyDown={(event) => {
              if (event.key === 'Escape' && event.currentTarget.open) {
                event.currentTarget.open = false
                event.currentTarget.querySelector('summary')?.focus()
              }
            }}
          >
            <summary className={`${navItemClass} cursor-pointer list-none gap-1 [&::-webkit-details-marker]:hidden`}>
              切换风格
              <ChevronDown aria-hidden="true" className="h-3 w-3 shrink-0 transition-transform group-open:rotate-180" />
            </summary>
            <div className="absolute right-0 top-full mt-2 w-40 rounded-2xl border border-white/15 bg-[#141414] p-1.5 text-sm shadow-xl">
              {styles.map(({ id, name }) => (
                <button
                  type="button"
                  key={id}
                  aria-pressed={style === id}
                  className="flex min-h-11 w-full items-center justify-between rounded-xl px-3 hover:bg-white/5 aria-pressed:bg-white/10"
                  onClick={() => {
                    const options = styleOptionsRef.current
                    if (options) {
                      options.open = false
                      options.querySelector('summary')?.focus({ preventScroll: true })
                    }
                    onChange(id)
                  }}
                >
                  {name}
                  {id === style && <Check aria-hidden="true" className="h-4 w-4" />}
                </button>
              ))}
            </div>
          </details>
        </li>
      </ul>
    </nav>
  )
}

function Hero() {
  return (
    <section id="home" className="h-screen min-h-[640px] bg-black p-4 md:p-6">
      <div className="relative h-full overflow-hidden rounded-2xl bg-[#0b0b0b] md:rounded-[2rem]">
        <video className="absolute inset-0 h-full w-full object-cover" autoPlay loop muted playsInline aria-hidden="true">
          <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4" type="video/mp4" />
        </video>
        <div className="noise-overlay pointer-events-none absolute inset-0 z-10 opacity-[.7] mix-blend-overlay" />
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-black/30 via-transparent to-black/60" />

        <div className="absolute inset-x-0 bottom-0 z-20 p-5 sm:p-7 md:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-end gap-6 md:grid-cols-12 md:gap-4">
            <div className="md:col-span-8">
              <h1 className="font-extrabold leading-085 tracking-[-.065em] text-[#E1E0CC] text-[22vw] sm:text-[22vw] md:text-[14.5vw] lg:text-[14.5vw] xl:text-[14vw] 2xl:text-[13.5vw]">
                <WordsPullUp text="WENDY" showAsterisk />
              </h1>
            </div>
            <div className="flex flex-col items-start gap-5 pb-1 md:col-span-4 md:pb-[1.5vw]">
              <motion.p
                className="max-w-md text-sm leading-[1.45] text-primary/70 md:text-base"
                initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .8, delay: .5, ease: EASE }}
              >
                WENDY 是我的个人作品集网页，包含我的个人介绍和设计的软件项目，欢迎您的观看！
              </motion.p>
              <motion.a
                href="#projects"
                className="group flex min-h-11 items-center gap-2 rounded-full bg-[#9eb2ff] py-1.5 pl-5 pr-1.5 text-sm font-medium text-black transition-[gap,transform] duration-200 hover:gap-3 active:scale-[.98] sm:text-base"
                initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .8, delay: .7, ease: EASE }}
              >
                查看作品
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black transition-transform duration-200 group-hover:scale-110 sm:h-10 sm:w-10">
                  <ArrowRight aria-hidden="true" className="h-4 w-4 text-primary" />
                </span>
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const inView = useInView(sectionRef, { once: true, margin: '-100px' })
  const reduceMotion = useReducedMotion()

  return (
    <section ref={sectionRef} id="about" className="relative scroll-mt-16 overflow-hidden bg-black px-4 py-20 sm:px-6 md:py-28 lg:py-36">
      <div className="bg-noise pointer-events-none absolute inset-0 opacity-[.08]" />
      <div className="relative mx-auto max-w-[1500px]">
        <div className="grid gap-4 lg:grid-cols-12">
          <motion.figure
            className="relative min-h-[480px] overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#F0D29C] via-[#C6A56D] to-[#72583B] shadow-[0_24px_80px_rgba(0,0,0,.28)] lg:col-span-4 lg:min-h-[620px]"
            initial={reduceMotion ? false : { opacity: 0, scale: .96 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: .8, ease: EASE }}
          >
            <img
              src="/assets/jack-3d-portrait.png"
              alt="JACK 的 3D 卡通半身像"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-white/5" />
            <figcaption className="absolute bottom-5 left-5 rounded-full border border-white/15 bg-black/50 px-4 py-2 text-xs uppercase tracking-[.2em] text-primary backdrop-blur-sm">
              Creative UI Designer
            </figcaption>
          </motion.figure>

          <motion.div
            className="flex min-h-[620px] flex-col rounded-[2rem] bg-[#101010] px-6 py-8 sm:px-10 sm:py-12 lg:col-span-8 lg:px-14 lg:py-16"
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: .8, delay: .12, ease: EASE }}
          >
            <p className="text-xs uppercase tracking-[.28em] text-primary/55">About me · 个人介绍</p>
            <h2 className="mt-8 text-5xl font-extrabold uppercase leading-[.92] tracking-[-.055em] text-[#E1E0CB] sm:text-6xl md:text-7xl xl:text-[6.5rem]">
              Hi, I am JACK
            </h2>
            <p className="mt-7 max-w-3xl text-base leading-[1.8] text-primary/65">
              {profile.introduction}
            </p>

            <dl className="mt-12 grid gap-x-10 gap-y-7 border-y border-white/10 py-9 sm:grid-cols-2">
              {[
                ['当前身份', profile.role],
                ['服务方向', profile.services],
                ['手机', profile.phone],
                ['邮箱', profile.email],
              ].map(([label, value]) => (
                <div key={label} className="grid grid-cols-[6.5rem_1fr] items-baseline gap-2">
                  <dt className="text-sm text-[#9ca3af]">{label}</dt>
                  <dd className="break-all text-sm text-[#E1E0CB] sm:text-base">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-auto flex flex-wrap gap-3 pt-10" aria-label="专业标签">
              {profile.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-primary/20 bg-primary/[.06] px-5 py-3 text-sm text-primary transition-colors duration-200 hover:border-primary/45 hover:bg-primary/[.1]">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="mt-20 md:mt-28">
          <div className="mb-10 flex items-end justify-between gap-6">
            <p className="text-xs uppercase tracking-[.28em] text-primary/55">Career Path</p>
            <h3 className="text-2xl font-light tracking-[-.03em] text-[#E1E0CB] sm:text-3xl">工作经历</h3>
          </div>

          <div className="relative">
            <div className="absolute bottom-0 left-[7px] top-0 w-px bg-white/15 md:bottom-auto md:left-0 md:right-0 md:top-[7px] md:h-px md:w-auto" />
            <div className="grid gap-10 md:grid-cols-4 md:gap-5">
              {careerPath.map((career, index) => (
                <motion.article
                  key={career.period}
                  className="relative pl-10 md:pl-0 md:pt-11"
                  initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: .7, delay: .18 + index * .12, ease: EASE }}
                >
                  <span
                    className="absolute left-0 top-0 h-[15px] w-[15px] rotate-45 border-[3px] border-black shadow-[0_0_22px_currentColor] md:top-0"
                    style={{ backgroundColor: career.color, color: career.color }}
                    aria-hidden="true"
                  />
                  <p className="text-xs tracking-[.12em] text-primary/45">{career.period}</p>
                  <h4 className="mt-4 min-h-[3.4rem] text-lg leading-[1.45] text-[#E1E0CB]">{career.company}</h4>
                  <span className="mt-5 inline-flex rounded-full border border-white/10 bg-[#151515] px-3.5 py-2 text-xs text-primary/75">
                    {career.role}
                  </span>
                  <p className="mt-5 max-w-xs text-sm leading-7 text-gray-400">{career.description}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project, index }: { project: typeof projects[number]; index: number }) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      ref={ref}
      className={`group relative flex min-h-[420px] flex-col rounded-[1.5rem] bg-[#212121] p-5 sm:p-6 lg:min-h-0 ${project.href ? 'cursor-pointer transition-colors duration-300 hover:bg-[#282828]' : ''}`}
      initial={reduceMotion ? false : { scale: .95, opacity: 0 }}
      animate={inView ? { scale: 1, opacity: 1 } : {}}
      transition={{ duration: .7, delay: index * .15, ease: [0.22, 1, 0.36, 1] }}
    >
      {project.href && (
        <a
          href={project.href}
          aria-label={`查看${project.title.replace('。', '')}详情`}
          className="absolute inset-0 z-10 rounded-[1.5rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9eb2ff] focus-visible:ring-offset-4 focus-visible:ring-offset-black"
        />
      )}
      <img src={project.image} alt="" className="h-12 w-12 rounded-xl object-cover" loading="lazy" />
      <div className="mt-12 flex items-start justify-between gap-4">
        <h3 className="text-xl font-normal text-[#E1E0CC]">{project.title}</h3>
        <span className="text-xs text-gray-500">{project.number}</span>
      </div>
      <ul className="mt-8 space-y-4">
        {project.items.map((item) => {
          const label = typeof item === 'string' ? item : item.label
          return (
            <li key={label} className="flex items-start gap-3 text-sm leading-6 text-gray-400">
              <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-primary" strokeWidth={1.7} />
              {typeof item === 'string' ? label : (
                <a href={item.href} className="relative z-20 inline-flex items-center gap-2 rounded-sm text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9eb2ff]">
                  {label}
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 -rotate-45" />
                </a>
              )}
            </li>
          )
        })}
      </ul>
      {project.href ? (
        <span className="pointer-events-none relative z-20 mt-auto flex min-h-11 items-center gap-2 pt-10 text-sm text-primary transition-colors group-hover:text-white">
          了解更多 <ArrowRight aria-hidden="true" className="h-4 w-4 -rotate-45 transition-transform group-hover:rotate-0" />
        </span>
      ) : project.learnMoreHref && (
        <a href={project.learnMoreHref} className="mt-auto flex min-h-11 items-center gap-2 pt-10 text-sm text-primary transition-colors hover:text-white">
          {project.learnMoreLabel ?? '了解更多'} <ArrowRight aria-hidden="true" className="h-4 w-4 -rotate-45 transition-transform group-hover:rotate-0" />
        </a>
      )}
    </motion.article>
  )
}

function Projects() {
  const videoRef = useRef<HTMLElement>(null)
  const inView = useInView(videoRef, { once: true, margin: '-100px' })
  const reduceMotion = useReducedMotion()

  return (
    <section id="projects" className="relative min-h-screen scroll-mt-16 overflow-hidden bg-black px-4 py-20 sm:px-6 md:py-28 lg:py-32">
      <div className="bg-noise pointer-events-none absolute inset-0 opacity-[.15]" />
      <div className="relative mx-auto max-w-[1500px]">
        <div className="mb-10 text-left sm:mb-14 lg:mb-16">
          <WordsPullUpMultiStyle
            className="justify-start text-xl font-normal leading-[1.15] sm:text-2xl md:text-3xl lg:text-4xl"
            segments={[
              { text: '项目经历', className: 'text-primary' },
            ]}
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-2 lg:min-h-[560px] lg:grid-cols-4 lg:gap-3">
          <motion.article
            ref={videoRef}
            className="cinematic-card relative min-h-[460px] overflow-hidden rounded-[1.5rem] bg-[#151515] lg:min-h-0"
            initial={reduceMotion ? false : { scale: .95, opacity: 0 }}
            animate={inView ? { scale: 1, opacity: 1 } : {}}
            transition={{ duration: .7, ease: [0.22, 1, 0.36, 1] }}
          >
            <video className="absolute inset-0 h-full w-full object-cover" autoPlay loop muted playsInline aria-hidden="true">
              <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_133058_0504132a-0cf3-4450-a370-8ea3b05c95d4.mp4" type="video/mp4" />
            </video>
            <p className="absolute inset-x-0 bottom-0 z-10 p-6 text-xl text-[#E1E0CC]">我的创意作品</p>
          </motion.article>
          {projects.map((project, index) => <ProjectCard key={project.number} project={project} index={index + 1} />)}
        </div>
      </div>
    </section>
  )
}

function SocialProjectPage() {
  const reduceMotion = useReducedMotion()

  return (
    <main className="min-h-screen bg-[#060606] text-[#E1E0CC]">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/85 px-4 backdrop-blur-xl sm:px-6">
        <div className="mx-auto flex min-h-16 max-w-[1600px] items-center justify-between gap-4">
          <a
            href="#projects"
            className="group inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm text-primary/75 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9eb2ff]"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
            返回项目经历
          </a>
          <div className="flex items-center gap-4 text-[10px] uppercase tracking-[.2em] text-primary/40 sm:text-xs">
            <span className="hidden sm:inline">Wendy · Social App</span>
            <span>01—18</span>
          </div>
        </div>
      </header>

      <section aria-label="社交软件项目完整案例" className="mx-auto max-w-[1600px] space-y-5 px-3 py-5 sm:space-y-8 sm:px-6 sm:py-8 lg:space-y-12 lg:py-12">
        {yuyueSlides.map((slide, index) => (
          <motion.figure
            key={slide.src}
            className="overflow-hidden rounded-xl border border-white/[.08] bg-[#0d0d0d] shadow-[0_24px_80px_rgba(0,0,0,.34)] [content-visibility:auto] [contain-intrinsic-size:900px] sm:rounded-2xl lg:rounded-[1.75rem]"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-8%' }}
            transition={{ duration: .65, ease: EASE }}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              className="block h-auto w-full"
              width="1920"
              height="1080"
              loading={index === 0 ? 'eager' : 'lazy'}
              decoding="async"
            />
          </motion.figure>
        ))}
      </section>

      <footer className="border-t border-white/10 px-4 py-10 sm:px-6">
        <div className="mx-auto flex max-w-[1600px] justify-center">
          <a
            href="#projects"
            className="group inline-flex min-h-12 items-center gap-3 rounded-full border border-primary/20 px-6 text-sm text-primary transition-colors hover:border-primary/45 hover:bg-primary/[.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9eb2ff]"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
            返回作品集
          </a>
        </div>
      </footer>
    </main>
  )
}

function MatrixProjectPage({ liantao = false }: { liantao?: boolean }) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const title = liantao ? '链淘后台管理平台' : 'Matrix Power 网页设计'
  const slides = liantao
    ? [{ src: '/assets/liantao/portfolio.png', width: 1440, height: 13430, title: '链淘后台管理平台完整案例' }]
    : matrixSlides

  useEffect(() => {
    const previousTitle = document.title
    document.title = `${title} — WENDY`
    headingRef.current?.focus({ preventScroll: true })
    return () => { document.title = previousTitle }
  }, [title])

  return (
    <main className="min-h-screen bg-[#101114] text-[#E1E0CC]">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/90 px-4 backdrop-blur-xl sm:px-6">
        <div className="mx-auto flex min-h-16 max-w-[1440px] items-center justify-between gap-4">
          <a
            href="#projects"
            className="group inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm text-primary/75 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9eb2ff]"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            返回项目经历
          </a>
          <span className="text-[10px] uppercase tracking-[.18em] text-primary/50 sm:text-xs">{liantao ? 'LIANTAO · ADMIN' : 'Matrix Power'}</span>
        </div>
      </header>

      <section aria-labelledby="matrix-title" className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 sm:py-14">
        <p className="text-xs uppercase tracking-[.22em] text-[#9eb2ff]">WENDY · Web Design</p>
        <h1 ref={headingRef} id="matrix-title" tabIndex={-1} className="mt-4 text-3xl font-normal tracking-[-.04em] outline-none sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 text-sm leading-7 text-primary/60">完整案例 · 点击图片可查看原尺寸大图</p>
        <nav aria-label="案例章节" className="mt-7 flex flex-wrap gap-2 sm:gap-3">
          {slides.map((slide, index) => (
            <button
              type="button"
              key={slide.src}
              onClick={() => {
                document.getElementById(`matrix-section-${index + 1}`)?.scrollIntoView({
                  behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
                })
              }}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/15 px-4 text-xs text-primary/70 transition-colors hover:border-primary/40 hover:text-primary"
            >
              <span className="text-primary/40">0{index + 1}</span>{slide.title}
            </button>
          ))}
        </nav>
      </section>

      <section aria-label={`${title}完整作品集图片`} className="mx-auto max-w-[1440px]">
        {slides.map((slide, index) => (
          <figure key={slide.src} id={`matrix-section-${index + 1}`} className="scroll-mt-16">
            <a href={slide.src} target="_blank" rel="noopener noreferrer" aria-label={`${slide.title}，在新标签页查看原尺寸图片`} className="block focus-visible:relative focus-visible:z-10 focus-visible:outline-offset-[-4px]">
              <img
                src={slide.src}
                alt={`${title}案例 ${index + 1}：${slide.title}`}
                width={slide.width}
                height={slide.height}
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
                className="block h-auto w-full"
              />
            </a>
          </figure>
        ))}
      </section>

      <footer className="border-t border-white/10 px-5 py-12 text-center sm:py-16">
        <a href="#projects" className="group inline-flex min-h-12 items-center gap-3 rounded-full border border-primary/20 px-6 text-sm text-primary transition-colors hover:border-primary/45 hover:bg-primary/[.06]">
          <ArrowLeft aria-hidden="true" className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          返回项目经历
        </a>
      </footer>
    </main>
  )
}

function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const inView = useInView(sectionRef, { once: true, margin: '-100px' })
  const reduceMotion = useReducedMotion()

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative min-h-[82vh] scroll-mt-16 overflow-hidden bg-black px-4 py-20 sm:px-6 md:py-28 lg:py-32"
    >
      <div className="bg-noise pointer-events-none absolute inset-0 opacity-[.1]" />
      <div className="pointer-events-none absolute -right-40 top-0 h-[520px] w-[520px] rounded-full bg-[#9eb2ff]/10 blur-[140px]" />

      <div className="relative mx-auto grid max-w-[1500px] items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        <motion.div
          className="flex min-h-[440px] flex-col justify-between border-t border-white/10 pt-7 lg:col-span-8 lg:min-h-[560px]"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: .8, ease: EASE }}
        >
          <div className="flex items-center justify-between gap-6">
            <p className="text-xs uppercase tracking-[.28em] text-primary/55">联系方式</p>
            <p className="text-xs uppercase tracking-[.22em] text-primary/35">Let’s work together</p>
          </div>

          <div className="py-16 lg:py-20">
            <p className="max-w-4xl text-[13.5vw] font-extrabold uppercase leading-[.92] tracking-[-.055em] text-[#E1E0CB] sm:text-[12vw] lg:text-[min(7.4vw,8.25rem)]">
              Let’s create
              <span className="block text-[#9eb2ff]">something</span>
              <span className="block">good.</span>
            </p>
          </div>

          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex min-h-12 w-fit items-center gap-3 rounded-full border border-primary/20 px-5 py-2 text-sm text-primary transition-colors hover:border-primary/45 hover:bg-primary/[.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9eb2ff]"
          >
            发起合作
            <ArrowRight aria-hidden="true" className="h-4 w-4 -rotate-45 transition-transform duration-200 group-hover:rotate-0" />
          </a>
        </motion.div>

        <motion.aside
          aria-label="联系信息"
          className="flex min-h-[440px] flex-col rounded-[2rem] border border-white/10 bg-[#101010] p-6 shadow-[0_28px_100px_rgba(0,0,0,.35)] sm:p-8 lg:col-span-4 lg:min-h-[560px] lg:p-10"
          initial={reduceMotion ? false : { opacity: 0, scale: .96 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: .8, delay: .12, ease: EASE }}
        >
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs uppercase tracking-[.25em] text-[#9eb2ff]">Contact</p>
            <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] text-primary/45">04</span>
          </div>

          <dl className="mt-16 divide-y divide-white/10 border-y border-white/10">
            <div className="grid gap-3 py-7 sm:grid-cols-[5.5rem_1fr] sm:items-baseline">
              <dt className="text-sm text-[#9ca3af]">手机号</dt>
              <dd>
                <a className="break-all text-base text-[#E1E0CB] transition-colors hover:text-white" href={`tel:${profile.phone}`}>
                  {profile.phone}
                </a>
              </dd>
            </div>
            <div className="grid gap-3 py-7 sm:grid-cols-[5.5rem_1fr] sm:items-baseline">
              <dt className="text-sm text-[#9ca3af]">邮箱</dt>
              <dd>
                <a className="break-all text-base text-[#E1E0CB] transition-colors hover:text-white" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
              </dd>
            </div>
          </dl>

          <div className="mt-auto pt-10">
            <p className="text-xs uppercase tracking-[.22em] text-primary/35">Available for collaboration</p>
            <p className="mt-4 max-w-sm text-sm leading-7 text-primary/60">
              欢迎交流 App、网页、小程序与 AIGC 产品设计合作。
            </p>
          </div>
        </motion.aside>
      </div>
    </section>
  )
}

export default function App() {
  const [page, setPage] = useState<Page>(pageFromHash)
  const [style, setStyle] = useState<Style>(initialStyle)
  const sectionToRestore = useRef<string | null>(null)

  function switchStyle(next: Style) {
    if (next === style) return
    const current = navigation.filter(([, hash]) =>
      (document.querySelector(hash)?.getBoundingClientRect().top ?? Infinity) <= window.innerHeight / 3
    )
    const section = current[current.length - 1]?.[1] ?? '#home'
    sectionToRestore.current = section
    const url = new URL(window.location.href)
    if (url.searchParams.has('style')) url.searchParams.set('style', next)
    url.hash = section === '#home' ? '' : section
    window.history.replaceState(window.history.state, '', url)
    setStyle(next)
  }

  useLayoutEffect(() => {
    const section = sectionToRestore.current
    if (section) {
      document.querySelector(section)?.scrollIntoView({ behavior: 'instant' })
      sectionToRestore.current = null
    }
  }, [style])

  useEffect(() => {
    try {
      localStorage.setItem(preferenceKey, style)
    } catch {
      // Storage may be unavailable in private browsing.
    }
  }, [style])

  useEffect(() => {
    let frame = 0
    function handleHashChange() {
      const nextPage = pageFromHash()
      setPage(nextPage)
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(() => {
        if (nextPage !== 'portfolio') {
          window.scrollTo({ top: 0, behavior: 'instant' })
        } else {
          document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
        }
      })
    }
    // Static case pages also link here directly with /#projects.
    const initialTarget = document.getElementById(window.location.hash.slice(1))
    if (initialTarget && window.scrollY === 0) initialTarget.scrollIntoView({ behavior: 'instant' })
    window.addEventListener('hashchange', handleHashChange)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [])

  if (page === 'social-project') return <SocialProjectPage />
  if (page === 'web-project') return <MatrixProjectPage />
  if (page === 'liantao-project') return <MatrixProjectPage liantao />

  return (
    <main className={style === 'creator' ? 'creator' : 'bg-black text-[#E1E0CC]'}>
      <Navigation style={style} onChange={switchStyle} />
      {style === 'creator' ? <Creator /> : (
        <>
          <Hero />
          <About />
          <Projects />
          <Contact />
        </>
      )}
    </main>
  )
}
