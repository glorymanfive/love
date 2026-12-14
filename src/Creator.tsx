import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react'
import { motion, useInView, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { careerPath, profile, projects } from './portfolio'
import './creator.css'

const assetRoot = '/assets/creator/'
const ease = [0.25, 0.1, 0.25, 1] as const

function FadeIn({ children, className, delay = 0, x = 0, y = 30, duration = .7 }: {
  children: ReactNode
  className?: string
  delay?: number
  x?: number
  y?: number
  duration?: number
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px' }}
      transition={{ delay, duration, ease }}
    >
      {children}
    </motion.div>
  )
}

function ContactButton() {
  return <a href="#contact" className="creator-button" aria-label="Contact me · 联系我">Contact me</a>
}

function MagnetPortrait() {
  const frame = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const box = frame.current
    const image = box?.querySelector('img')
    if (!box || !image || reduce || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    let active = false
    let raf = 0
    function reset() {
      cancelAnimationFrame(raf)
      if (!active || !image) return
      active = false
      image.style.transition = 'transform .6s ease-in-out'
      image.style.transform = 'translate3d(0,0,0)'
    }
    function follow(event: PointerEvent) {
      if (!box || !image || event.pointerType === 'touch') return
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const bounds = box.getBoundingClientRect()
        const dx = event.clientX - bounds.left - bounds.width / 2
        const dy = event.clientY - bounds.top - bounds.height / 2
        if (Math.abs(dx) > bounds.width / 2 + 150 || Math.abs(dy) > bounds.height / 2 + 150) {
          reset()
          return
        }
        active = true
        image.style.transition = 'transform .3s ease-out'
        image.style.transform = `translate3d(${dx / 3}px,${dy / 3}px,0)`
      })
    }
    window.addEventListener('pointermove', follow, { passive: true })
    document.documentElement.addEventListener('pointerleave', reset)
    window.addEventListener('blur', reset)
    window.addEventListener('scroll', reset, { passive: true })
    return () => {
      window.removeEventListener('pointermove', follow)
      document.documentElement.removeEventListener('pointerleave', reset)
      window.removeEventListener('blur', reset)
      window.removeEventListener('scroll', reset)
      reset()
    }
  }, [reduce])

  return (
    <div ref={frame} className="creator-portrait">
      <FadeIn delay={.6}>
        <img width="1150" height="1245" src={assetRoot + 'portrait.webp'} alt="Jack 的 3D 头像" draggable={false} />
      </FadeIn>
    </div>
  )
}

function HeroSection() {
  return (
    <section id="home" className="creator-hero relative isolate flex flex-col justify-between">
      <div className="overflow-hidden">
        <FadeIn delay={.15} y={40}>
          <h1 className="hero-heading whitespace-nowrap text-center font-black uppercase leading-none">Hi, I&apos;m Jack</h1>
        </FadeIn>
      </div>
      <MagnetPortrait />
      <div className="creator-hero-base relative z-20 flex items-end justify-between gap-4">
        <FadeIn delay={.35} y={20}>
          <p className="font-light uppercase leading-snug tracking-wide">
            A UI/UX designer crafting apps, websites and playful digital experiences
          </p>
        </FadeIn>
        <FadeIn delay={.5} y={20}><ContactButton /></FadeIn>
      </div>
    </section>
  )
}

// Start in the middle copy so neither direction exposes an empty track.
const galleryRows = [
  [[1, 16], [2, 7], [3], [4, 15], [5, 13], [6, 18], [7, 14], [8, 19], [9, 11], [10], [11, 12]],
  [[12, 17], [13, 20], [14, 9], [15, 4], [16, 1], [17, 21], [18, 6], [19, 8], [20, 5], [21, 2]],
]

function MarqueeSection() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const visible = useInView(ref, { margin: '120px' })
  const { scrollY } = useScroll()
  const right = useTransform(scrollY, () => {
    if (!ref.current) return -200
    const top = ref.current.getBoundingClientRect().top
    return (window.innerHeight - top) * .3 - 200
  })
  const left = useTransform(right, value => -value)

  return (
    <div ref={ref} aria-hidden="true" className="flex flex-col gap-3 overflow-hidden pb-10 pt-24 sm:pt-32 md:pt-40">
      {galleryRows.map((row, i) => (
        <motion.div
          key={i}
          className="creator-track"
          style={{ x: reduce ? 0 : i === 0 ? right : left }}
        >
          {[0, 1, 2].map(copy => (
            <div key={copy} className="flex shrink-0 gap-3 pr-3">
              {row.map(([cover, detail]) => (
                <div className="creator-tile" key={cover}>
                  <img src={`${assetRoot}tile-${cover}.webp`} alt="" loading="lazy" decoding="async" />
                  {visible && !reduce && detail && (
                    <img src={`${assetRoot}tile-${detail}.webp`} alt="" loading="lazy" decoding="async"
                      style={{ animationDelay: `${(cover % 5) * .8}s`, opacity: 0 }} />
                  )}
                </div>
              ))}
            </div>
          ))}
        </motion.div>
      ))}
    </div>
  )
}

function Letter({ progress, index, count, children }: {
  progress: MotionValue<number>
  index: number
  count: number
  children: string
}) {
  const start = (index / count) * .87
  const opacity = useTransform(progress, [start, start + .13], [.2, 1])
  return <motion.span style={{ opacity }}>{children}</motion.span>
}

function AnimatedText({ text }: { text: string }) {
  const target = useRef<HTMLParagraphElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target, offset: ['start 0.8', 'end 0.2'] })
  const letters = Array.from(text)
  return (
    <p ref={target} className="mx-auto max-w-[560px] text-[clamp(1rem,2vw,1.35rem)] font-medium leading-relaxed">
      {reduce ? text : (
        <>
          <span className="sr-only">{text}</span>
          <span aria-hidden="true">
            {letters.map((char, index) => (
              <Letter key={index} progress={scrollYProgress} index={index} count={letters.length}>{char}</Letter>
            ))}
          </span>
        </>
      )}
    </p>
  )
}

const ornaments = [
  ['moon', 'left-[2%] top-[4%] w-[120px] sm:w-[160px] md:left-[4%] md:w-[210px]', -80, .1],
  ['block', 'right-[2%] top-[4%] w-[120px] sm:w-[160px] md:right-[4%] md:w-[210px]', 80, .15],
  ['smile', 'bottom-[8%] left-[6%] w-[100px] sm:w-[140px] md:left-[10%] md:w-[180px]', -80, .25],
  ['cursor', 'bottom-[8%] right-[6%] w-[130px] sm:w-[170px] md:right-[10%] md:w-[220px]', 80, .3],
] as const

function AboutSection() {
  return (
    <section id="about" className="relative">
      <div className="creator-bio relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 text-center sm:px-8 md:px-10">
        {ornaments.map(([name, position, x, delay]) => (
          <FadeIn key={name} className={`creator-ornament pointer-events-none absolute ${position}`} x={x} y={0} delay={delay} duration={.9}>
            <img src={assetRoot + name + '.webp'} loading="lazy" alt="" />
          </FadeIn>
        ))}
        <FadeIn y={40} className="relative mb-10 sm:mb-14 md:mb-16">
          <h2 className="creator-title hero-heading">About me</h2>
        </FadeIn>
        <div className="relative">
          <AnimatedText text={profile.introduction} />
          <p className="mt-6 text-sm font-light uppercase tracking-[.12em] text-[#bbccd7]">
            {profile.role}　/　{profile.services}
          </p>
        </div>
        <FadeIn className="relative mt-16 sm:mt-20 md:mt-24"><ContactButton /></FadeIn>
      </div>
      <div className="mx-auto max-w-[1580px] px-6 pb-24 md:px-10 md:pb-36">
        <div className="mb-8 flex items-center justify-between gap-6">
          <h3 className="text-xl font-medium uppercase tracking-wide sm:text-3xl">Career path</h3>
          <p className="text-sm tracking-wider">工作经历</p>
        </div>
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {careerPath.map((career, index) => (
            <FadeIn key={career.period} delay={index * .08} className="border-t border-current/25 pt-5">
              <p className="font-light tracking-wider text-[#bbccd7]">{career.period}</p>
              <h4 className="mb-1 mt-4 text-xl font-medium">{career.company}</h4>
              <p className="text-sm text-[#bbccd7]">{career.role}</p>
              <p className="mt-5 max-w-sm text-sm leading-7 text-[#b2bbc1]">{career.description}</p>
            </FadeIn>
          ))}
        </div>
        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-[#bbccd7]" aria-label="专业标签">
          {profile.tags.map(tag => <li key={tag}>{tag}</li>)}
        </ul>
      </div>
    </section>
  )
}

const services = [
  ['Product prototyping', '产品原型设计', '梳理业务流程，绘制低保真原型。采收配送项目关注计划改期和拆包，沃噻充电项目关注首次授权和自动启充。'],
  ['Mobile UI', '移动端设计', '从发现用户、浏览资料到发起对话，设计社交 App 的界面和交互。'],
  ['Game UI', '游戏界面设计', '设计小游戏的角色成长、道具和奖励界面，以及小程序的抽奖和领奖流程。'],
  ['Motion design', '动效设计', '制作小游戏人物骨骼动画，并为 App 和小程序设计交互动效。'],
  ['Web design', '网页设计', '设计 Matrix Power 的产品官网与链淘管理后台，分别呈现产品信息和日常业务操作。'],
]

function ServicesSection() {
  return (
    <section id="services" className="creator-panel bg-white text-[#0c0c0c]">
      <FadeIn><h2 className="creator-title mb-16 sm:mb-20 md:mb-28">Services</h2></FadeIn>
      <ol className="mx-auto max-w-5xl divide-y divide-black/15">
        {services.map(([name, title, description], index) => (
          <li key={name}>
            <FadeIn className="creator-service flex items-start justify-between gap-5 py-8 sm:items-center sm:py-10 md:py-12" delay={index * .1}>
              <span className="creator-number" aria-hidden="true">0{index + 1}</span>
              <div className="w-full max-w-2xl">
                <h3 className="flex flex-wrap items-baseline gap-x-4 font-medium uppercase leading-tight">
                  {name}<span className="text-sm">{title}</span>
                </h3>
                <p className="mt-3 font-light leading-relaxed opacity-60">{description}</p>
              </div>
            </FadeIn>
          </li>
        ))}
      </ol>
    </section>
  )
}

const categories = ['Product prototypes', 'Mobile design', 'Selected work']

function StackCard({ project, index, progress }: {
  project: typeof projects[number]
  index: number
  progress: MotionValue<number>
}) {
  const reduce = useReducedMotion()
  const total = projects.length
  const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - 1 - index) * .03])
  const href = project.href ?? project.learnMoreHref
  const action = project.learnMoreLabel ?? '了解更多'

  return (
    <motion.article
      className="creator-card"
      style={{ gridRow: `${index + 1} / ${total + 1}`, top: `calc(var(--stack-top) + ${index * 28}px)`, scale: reduce ? 1 : scale }}
    >
      <div className="creator-card-top flex items-center gap-4 sm:gap-7">
        <span className="creator-number">{project.number}</span>
        <div className="mr-auto">
          <p className="text-[clamp(.625rem,1.05vw,1rem)] uppercase tracking-widest text-[#bbccd7]">{categories[index]}</p>
          <h3 className="mt-1 text-[clamp(1rem,2.6vw,2.5rem)] font-medium leading-tight">{project.title}</h3>
        </div>
        <a className="creator-ghost" href={href} aria-label={`${project.title} · ${action}`}>
          {action} <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
      <ul className="creator-case-links flex flex-wrap items-center gap-x-6 gap-y-1 text-sm sm:text-base">
        {project.items.map(item => typeof item === 'string'
          ? <li key={item} className="text-[#a2adb4]">{item}</li>
          : (
            <li key={item.label}>
              <a href={item.href} className="inline-flex min-h-11 items-center gap-1 hover:text-white">
                <span className="underline decoration-current/40 underline-offset-4">{item.label}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </li>
          )
        )}
      </ul>
      <div className="creator-collage" aria-hidden="true">
        {[1, 2, 3].map(n => (
          <img key={n} alt="" loading="lazy" decoding="async" src={`${assetRoot}project-${index * 3 + n}.webp`} />
        ))}
      </div>
    </motion.article>
  )
}

function ProjectsSection() {
  const target = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target, offset: ['start start', 'end end'] })
  return (
    <section id="projects" className="creator-panel relative z-10 -mt-10 bg-[#0c0c0c] sm:-mt-12 md:-mt-14">
      <FadeIn><h2 className="creator-title hero-heading mb-12 sm:mb-16 md:mb-24">Project</h2></FadeIn>
      <div ref={target} className="creator-stack mx-auto max-w-[1500px]">
        {projects.map((project, index) => (
          <StackCard key={project.number} project={project} index={index} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  )
}

function ContactSection() {
  return (
    <section id="contact" className="creator-panel mx-auto flex min-h-[78svh] max-w-[1600px] flex-col justify-center">
      <div className="flex items-center justify-between border-t border-white/25 pt-6 uppercase tracking-widest">
        <h2>Contact · 联系我</h2>
        <a href="#home" aria-label="回到首页" className="flex h-12 w-12 items-center justify-center rounded-full border border-current hover:bg-white/10">
          <ArrowUp aria-hidden="true" />
        </a>
      </div>
      <FadeIn className="my-16 md:my-24">
        <p className="creator-title hero-heading">Let’s create<br />something good.</p>
      </FadeIn>
      <p className="mb-8 text-center text-sm text-[#bbccd7] sm:text-lg">欢迎交流 App、网页、小程序与 AIGC 产品设计合作。</p>
      <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-5 text-lg sm:text-2xl">
        <a href={`tel:${profile.phone}`}>{profile.phone}</a>
        <a href={`mailto:${profile.email}`} className="creator-button">发起合作 <ArrowUpRight aria-hidden="true" size={18} /></a>
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </div>
    </section>
  )
}

export default function Creator() {
  useLayoutEffect(() => {
    const title = document.title
    const theme = document.querySelector('meta[name="theme-color"]')
    const color = theme?.getAttribute('content') ?? '#000000'
    document.title = 'Jack -- 3D Creator'
    document.documentElement.classList.add('creator-mode')
    theme?.setAttribute('content', '#0C0C0C')
    return () => {
      document.title = title
      document.documentElement.classList.remove('creator-mode')
      theme?.setAttribute('content', color)
    }
  }, [])

  return (
    <>
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <ContactSection />
    </>
  )
}
