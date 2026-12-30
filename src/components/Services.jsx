import { Globe, Smartphone, Server, Cloud, ShieldCheck, Palette } from 'lucide-react'
import { useLang } from '../i18n.jsx'
import SectionHeader from './SectionHeader.jsx'
import TiltCard from './TiltCard.jsx'

const ICONS = [Globe, Smartphone, Server, Cloud, ShieldCheck, Palette]

export default function Services() {
  const { t } = useLang()
  return (
    <section id="services" className="section container">
      <SectionHeader tag={t.services.tag} title={t.services.title} subtitle={t.services.subtitle} />
      <div className="services-grid">
        {t.services.items.map((s, i) => {
          const Icon = ICONS[i]
          return (
            <TiltCard
              key={i}
              className="service-card"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: (i % 3) * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="icon-wrap"><Icon size={28} /></div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <span className="card-num">0{i + 1}</span>
            </TiltCard>
          )
        })}
      </div>
    </section>
  )
}
