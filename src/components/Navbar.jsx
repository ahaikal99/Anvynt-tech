import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useLang } from '../i18n.jsx'

export default function Navbar() {
  const { t, lang, setLang } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    ['services', t.nav.services],
    ['process', t.nav.process],
    ['projects', t.nav.projects],
    ['about', t.nav.about],
    ['contact', t.nav.contact],
  ]

  const LangSwitch = () => (
    <div className="lang-switch" role="group" aria-label="Language">
      {['ms', 'en'].map((l) => (
        <button key={l} onClick={() => setLang(l)} className={lang === l ? 'active' : ''}>
          {lang === l && <motion.span layoutId="lang-pill" className="lang-pill" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
          <span className="lang-label">{l === 'ms' ? 'BM' : 'EN'}</span>
        </button>
      ))}
    </div>
  )

  return (
    <motion.header
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="nav-inner">
        <a href="#top" className="logo">
          <img src="/logo-full.png" alt="Anvynt Technologies" />
        </a>

        <nav className="nav-links">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`}>{label}</a>
          ))}
        </nav>

        <div className="nav-actions">
          <LangSwitch />
          <a href="#contact" className="btn btn-primary btn-sm desktop-only">{t.nav.cta}</a>
          <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            {links.map(([id, label], i) => (
              <motion.a
                key={id}
                href={`#${id}`}
                onClick={() => setOpen(false)}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.05 }}
              >
                {label}
              </motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
