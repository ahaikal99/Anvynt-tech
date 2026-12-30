import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { useLang } from '../i18n.jsx'

export default function Hero() {
  const { t, lang } = useLang()
  const [index, setIndex] = useState(0)
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 600], [0, 150])
  const opacity = useTransform(scrollY, [0, 500], [1, 0])

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % t.hero.rotating.length), 2600)
    return () => clearInterval(id)
  }, [t.hero.rotating.length])

  const container = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } } }
  const item = {
    hidden: { opacity: 0, y: 40, filter: 'blur(10px)' },
    show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
  }

  return (
    <section id="top" className="hero">
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />
      <div className="grid-bg" />

      <motion.div className="hero-content" style={{ y, opacity }} variants={container} initial="hidden" animate="show" key={lang}>
        <motion.div className="hero-logo-wrap" variants={item}>
          <div className="hero-logo" role="img" aria-label="ANV" />
        </motion.div>

        <motion.div className="badge" variants={item}>
          <span className="pulse-dot" />
          <Sparkles size={14} />
          {t.hero.badge}
        </motion.div>

        <motion.h1 variants={item}>
          {t.hero.title1}{' '}
          <span className="rotating-wrap">
            <AnimatePresence mode="wait">
              <motion.span
                key={t.hero.rotating[index]}
                className="gradient-text rotating"
                initial={{ y: '100%', opacity: 0, rotateX: -80 }}
                animate={{ y: '0%', opacity: 1, rotateX: 0 }}
                exit={{ y: '-100%', opacity: 0, rotateX: 80 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                {t.hero.rotating[index]}
              </motion.span>
            </AnimatePresence>
          </span>
          <br />
          {t.hero.title2}
        </motion.h1>

        <motion.p className="hero-sub" variants={item}>{t.hero.subtitle}</motion.p>

        <motion.div className="hero-buttons" variants={item}>
          <a href="#contact" className="btn btn-primary">
            {t.hero.primary} <ArrowRight size={18} />
          </a>
          <a href="#services" className="btn btn-ghost">{t.hero.secondary}</a>
        </motion.div>
      </motion.div>

      <motion.a href="#services" className="scroll-indicator" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>
        <span className="mouse"><span className="wheel" /></span>
        <small>{t.hero.scroll}</small>
      </motion.a>
    </section>
  )
}
