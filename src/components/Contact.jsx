import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin, MessageCircle, Send } from 'lucide-react'
import { useLang } from '../i18n.jsx'
import { CONTACT } from '../config.js'
import SectionHeader from './SectionHeader.jsx'

export default function Contact() {
  const { t } = useLang()
  const [form, setForm] = useState({ name: '', email: '', service: '', message: '' })
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  // Buka aplikasi emel pengguna dengan mesej yang telah diisi
  const submit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`[Anvynt] ${form.service || 'Project'} — ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="section container">
      <SectionHeader tag={t.contact.tag} title={t.contact.title} subtitle={t.contact.subtitle} />
      <div className="contact-grid">
        <motion.div
          className="contact-info"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <a href={`mailto:${CONTACT.email}`} className="info-item">
            <span className="icon-wrap"><Mail size={22} /></span>
            <div><small>{t.contact.email}</small><strong>{CONTACT.email}</strong></div>
          </a>
          <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noreferrer" className="info-item">
            <span className="icon-wrap"><MessageCircle size={22} /></span>
            <div><small>WhatsApp</small><strong>+{CONTACT.whatsapp}</strong></div>
          </a>
          <div className="info-item">
            <span className="icon-wrap"><MapPin size={22} /></span>
            <div><small>Lokasi / Location</small><strong>{CONTACT.location}</strong></div>
          </div>
          <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noreferrer" className="btn btn-ghost full">
            <MessageCircle size={18} /> {t.contact.whatsapp}
          </a>
        </motion.div>

        <motion.form
          className="contact-form"
          onSubmit={submit}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="form-row">
            <label>
              <span>{t.contact.name}</span>
              <input required value={form.name} onChange={set('name')} />
            </label>
            <label>
              <span>{t.contact.email}</span>
              <input required type="email" value={form.email} onChange={set('email')} />
            </label>
          </div>
          <label>
            <span>{t.contact.service}</span>
            <select value={form.service} onChange={set('service')}>
              <option value="">{t.contact.choose}</option>
              {t.services.items.map((s) => <option key={s.title}>{s.title}</option>)}
            </select>
          </label>
          <label>
            <span>{t.contact.message}</span>
            <textarea required rows={5} value={form.message} onChange={set('message')} placeholder={t.contact.placeholderMsg} />
          </label>
          <motion.button type="submit" className="btn btn-primary full" whileTap={{ scale: 0.97 }}>
            {t.contact.send} <Send size={18} />
          </motion.button>
        </motion.form>
      </div>
    </section>
  )
}
