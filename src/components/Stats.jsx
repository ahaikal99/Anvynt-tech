import { useEffect, useRef } from 'react'
import { motion, useInView, animate } from 'framer-motion'
import { useLang } from '../i18n.jsx'

function Counter({ value, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  useEffect(() => {
    if (!inView) return
    const controls = animate(0, value, {
      duration: 2,
      ease: 'easeOut',
      onUpdate: (v) => { if (ref.current) ref.current.textContent = Math.round(v) + suffix },
    })
    return () => controls.stop()
  }, [inView, value, suffix])
  return <span ref={ref}>0{suffix}</span>
}

export default function Stats() {
  const { t } = useLang()
  return (
    <section className="stats container">
      {t.stats.map((s, i) => (
        <motion.div
          key={s.label}
          className="stat"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, duration: 0.6 }}
        >
          <strong className="gradient-text"><Counter value={s.value} suffix={s.suffix} /></strong>
          <span>{s.label}</span>
        </motion.div>
      ))}
    </section>
  )
}
