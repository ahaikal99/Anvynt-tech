import { motion } from 'framer-motion'
import { CheckCircle2, Cpu } from 'lucide-react'
import { useLang } from '../i18n.jsx'

export default function About() {
  const { t } = useLang()
  return (
    <section id="about" className="section container about">
      <motion.div
        className="about-visual"
        initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="orbit orbit-1"><span /></div>
        <div className="orbit orbit-2"><span /></div>
        <div className="orbit orbit-3"><span /></div>
        <div className="core"><Cpu size={44} /></div>
      </motion.div>

      <motion.div
        className="about-text"
        initial={{ opacity: 0, x: 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8 }}
      >
        <span className="tag">{t.about.tag}</span>
        <h2>{t.about.title}</h2>
        <p>{t.about.p1}</p>
        <p>{t.about.p2}</p>
        <ul>
          {t.about.points.map((pt, i) => (
            <motion.li
              key={pt}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.1 }}
            >
              <CheckCircle2 size={20} /> {pt}
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}
