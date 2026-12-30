import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useLang } from '../i18n.jsx'
import SectionHeader from './SectionHeader.jsx'

const GRADIENTS = [
  'linear-gradient(135deg,#06b6d4 0%,#3b82f6 50%,#8b5cf6 100%)',
  'linear-gradient(135deg,#a855f7 0%,#ec4899 100%)',
  'linear-gradient(135deg,#10b981 0%,#06b6d4 100%)',
  'linear-gradient(135deg,#f59e0b 0%,#ef4444 60%,#a855f7 100%)',
]

function Mockup({ type, gradient }) {
  return (
    <div className="mockup" style={{ '--g': gradient }}>
      <div className="mockup-glow" />
      {type === 'Mobile App' ? (
        <div className="phone">
          <div className="phone-notch" />
          <div className="sk sk-title" />
          <div className="sk-row"><div className="sk sk-box" /><div className="sk sk-box" /></div>
          <div className="sk sk-line" /><div className="sk sk-line short" />
        </div>
      ) : type === 'Server' ? (
        <div className="terminal">
          <div className="term-bar"><i /><i /><i /></div>
          <code><b>$</b> deploy --prod</code>
          <code className="ok">✔ build complete</code>
          <code className="ok">✔ 3 nodes healthy</code>
          <code><b>$</b> <span className="caret" /></code>
        </div>
      ) : (
        <div className="browser">
          <div className="term-bar"><i /><i /><i /></div>
          <div className="sk sk-title" />
          <div className="sk-row"><div className="sk sk-box" /><div className="sk sk-box" /><div className="sk sk-box" /></div>
          <div className="sk sk-line" /><div className="sk sk-line short" />
        </div>
      )}
    </div>
  )
}

export default function Projects() {
  const { t } = useLang()
  return (
    <section id="projects" className="section container">
      <SectionHeader tag={t.projects.tag} title={t.projects.title} subtitle={t.projects.subtitle} />
      <div className="projects-grid">
        {t.projects.items.map((p, i) => (
          <motion.article
            key={i}
            className="project-card"
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: (i % 2) * 0.15, duration: 0.7 }}
            whileHover={{ y: -8 }}
          >
            <Mockup type={p.cat} gradient={GRADIENTS[i]} />
            <div className="project-info">
              <div>
                <span className="project-cat">{p.cat}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
              <span className="project-arrow"><ArrowUpRight size={20} /></span>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
