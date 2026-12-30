import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { MessagesSquare, PenTool, Code, Rocket } from 'lucide-react'
import { useLang } from '../i18n.jsx'
import SectionHeader from './SectionHeader.jsx'

const ICONS = [MessagesSquare, PenTool, Code, Rocket]

export default function Process() {
  const { t } = useLang()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const height = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section id="process" className="section container">
      <SectionHeader tag={t.process.tag} title={t.process.title} />
      <div className="timeline" ref={ref}>
        <div className="timeline-line"><motion.div className="timeline-fill" style={{ height }} /></div>
        {t.process.steps.map((s, i) => {
          const Icon = ICONS[i]
          return (
            <motion.div
              key={i}
              className={`timeline-item ${i % 2 ? 'right' : 'left'}`}
              initial={{ opacity: 0, x: i % 2 ? 80 : -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="timeline-dot"><Icon size={20} /></div>
              <div className="timeline-card">
                <span className="step">STEP 0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
