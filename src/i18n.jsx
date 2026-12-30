import { createContext, useContext, useEffect, useState } from 'react'

export const translations = {
  ms: {
    nav: { services: 'Servis', process: 'Proses', projects: 'Projek', about: 'Tentang', contact: 'Hubungi', cta: 'Mula Projek' },
    hero: {
      badge: 'Penyelesaian Teknologi Freelance',
      title1: 'Kami Bina',
      rotating: ['Laman Web', 'Aplikasi Mudah Alih', 'Sistem Server', 'Penyelesaian Cloud'],
      title2: 'Masa Depan Digital Anda',
      subtitle:
        'Anvynt Technologies membantu perniagaan dan individu membina produk digital yang pantas, selamat dan cantik — dari idea hingga pelancaran.',
      primary: 'Mulakan Projek',
      secondary: 'Lihat Servis',
      scroll: 'Skrol ke bawah',
    },
    stats: [
      { value: 50, suffix: '+', label: 'Projek Siap' },
      { value: 99, suffix: '%', label: 'Kepuasan Pelanggan' },
      { value: 24, suffix: '/7', label: 'Sokongan Teknikal' },
      { value: 5, suffix: '+', label: 'Tahun Pengalaman' },
    ],
    services: {
      tag: 'Apa Kami Buat',
      title: 'Servis Yang Kami Tawarkan',
      subtitle: 'Penyelesaian teknologi lengkap untuk membawa idea anda ke peringkat seterusnya.',
      items: [
        { title: 'Pembangunan Web', desc: 'Laman web korporat, e-dagang dan aplikasi web moden yang responsif dan pantas.' },
        { title: 'Aplikasi Mudah Alih', desc: 'Aplikasi Android & iOS dengan pengalaman pengguna yang lancar dan menarik.' },
        { title: 'Server & DevOps', desc: 'Setup, konfigurasi dan penyelenggaraan server Linux, CI/CD dan automasi.' },
        { title: 'Cloud & Hosting', desc: 'Migrasi dan pengurusan cloud (AWS, GCP, Azure) yang stabil dan berskala.' },
        { title: 'Keselamatan Siber', desc: 'Audit keselamatan, SSL, firewall dan perlindungan data untuk sistem anda.' },
        { title: 'UI/UX Design', desc: 'Reka bentuk antara muka yang cantik, intuitif dan berfokuskan pengguna.' },
      ],
    },
    process: {
      tag: 'Cara Kami Bekerja',
      title: 'Proses Yang Telus & Teratur',
      steps: [
        { title: 'Perbincangan', desc: 'Kami fahami keperluan, matlamat dan bajet projek anda.' },
        { title: 'Perancangan & Reka Bentuk', desc: 'Pelan teknikal dan prototaip reka bentuk disediakan untuk kelulusan.' },
        { title: 'Pembangunan', desc: 'Kod ditulis dengan standard terbaik, dengan kemas kini berkala kepada anda.' },
        { title: 'Pelancaran & Sokongan', desc: 'Produk dilancarkan dan kami terus memberi sokongan selepas siap.' },
      ],
    },
    projects: {
      tag: 'Portfolio',
      title: 'Contoh Projek',
      subtitle: 'Jenis projek yang kami bangunkan untuk pelanggan.',
      items: [
        { title: 'Platform E-Dagang', cat: 'Web App', desc: 'Kedai online dengan sistem pembayaran dan dashboard admin.' },
        { title: 'Aplikasi Tempahan', cat: 'Mobile App', desc: 'Aplikasi tempahan masa nyata dengan notifikasi.' },
        { title: 'Infrastruktur Cloud', cat: 'Server', desc: 'Kluster server automatik dengan pemantauan 24/7.' },
        { title: 'Sistem Pengurusan', cat: 'Web App', desc: 'Sistem dalaman untuk pengurusan inventori dan staf.' },
      ],
    },
    about: {
      tag: 'Tentang Kami',
      title: 'Teknologi Dengan Sentuhan Peribadi',
      p1: 'Anvynt Technologies ialah perkhidmatan teknologi freelance yang memberi tumpuan kepada kualiti, ketelusan dan hasil sebenar.',
      p2: 'Setiap projek dikendalikan secara langsung — tiada orang tengah, komunikasi jelas, dan harga yang berpatutan.',
      points: ['Komunikasi terus & pantas', 'Kod bersih & mudah diselenggara', 'Harga telus tanpa caj tersembunyi', 'Sokongan selepas pelancaran'],
    },
    contact: {
      tag: 'Hubungi Kami',
      title: 'Jom Bina Sesuatu Yang Hebat',
      subtitle: 'Ada idea projek? Ceritakan kepada kami dan kami akan maklum balas secepat mungkin.',
      name: 'Nama',
      email: 'Emel',
      service: 'Servis',
      message: 'Mesej',
      send: 'Hantar Mesej',
      whatsapp: 'WhatsApp Kami',
      placeholderMsg: 'Ceritakan tentang projek anda...',
      choose: 'Pilih servis',
    },
    footer: { rights: 'Hak cipta terpelihara.', tagline: 'Membina masa depan digital, satu baris kod pada satu masa.' },
  },

  en: {
    nav: { services: 'Services', process: 'Process', projects: 'Projects', about: 'About', contact: 'Contact', cta: 'Start Project' },
    hero: {
      badge: 'Freelance Technology Solutions',
      title1: 'We Build',
      rotating: ['Websites', 'Mobile Apps', 'Server Systems', 'Cloud Solutions'],
      title2: 'Your Digital Future',
      subtitle:
        'Anvynt Technologies helps businesses and individuals build fast, secure and beautiful digital products — from idea to launch.',
      primary: 'Start a Project',
      secondary: 'Our Services',
      scroll: 'Scroll down',
    },
    stats: [
      { value: 50, suffix: '+', label: 'Projects Delivered' },
      { value: 99, suffix: '%', label: 'Client Satisfaction' },
      { value: 24, suffix: '/7', label: 'Technical Support' },
      { value: 5, suffix: '+', label: 'Years Experience' },
    ],
    services: {
      tag: 'What We Do',
      title: 'Services We Offer',
      subtitle: 'End-to-end technology solutions to take your ideas to the next level.',
      items: [
        { title: 'Web Development', desc: 'Corporate sites, e-commerce and modern web apps that are responsive and fast.' },
        { title: 'Mobile Apps', desc: 'Android & iOS apps with smooth, engaging user experiences.' },
        { title: 'Server & DevOps', desc: 'Linux server setup, configuration, maintenance, CI/CD and automation.' },
        { title: 'Cloud & Hosting', desc: 'Stable, scalable cloud migration and management (AWS, GCP, Azure).' },
        { title: 'Cyber Security', desc: 'Security audits, SSL, firewalls and data protection for your systems.' },
        { title: 'UI/UX Design', desc: 'Beautiful, intuitive and user-focused interface design.' },
      ],
    },
    process: {
      tag: 'How We Work',
      title: 'A Clear & Structured Process',
      steps: [
        { title: 'Discovery', desc: 'We understand your needs, goals and project budget.' },
        { title: 'Planning & Design', desc: 'Technical plans and design prototypes are prepared for approval.' },
        { title: 'Development', desc: 'Code built to the best standards, with regular updates to you.' },
        { title: 'Launch & Support', desc: 'Your product goes live and we keep supporting it afterwards.' },
      ],
    },
    projects: {
      tag: 'Portfolio',
      title: 'Sample Projects',
      subtitle: 'The kinds of projects we build for clients.',
      items: [
        { title: 'E-Commerce Platform', cat: 'Web App', desc: 'Online store with payment system and admin dashboard.' },
        { title: 'Booking App', cat: 'Mobile App', desc: 'Real-time booking app with notifications.' },
        { title: 'Cloud Infrastructure', cat: 'Server', desc: 'Automated server cluster with 24/7 monitoring.' },
        { title: 'Management System', cat: 'Web App', desc: 'Internal system for inventory and staff management.' },
      ],
    },
    about: {
      tag: 'About Us',
      title: 'Technology With a Personal Touch',
      p1: 'Anvynt Technologies is a freelance technology service focused on quality, transparency and real results.',
      p2: 'Every project is handled directly — no middlemen, clear communication, and fair pricing.',
      points: ['Direct & fast communication', 'Clean, maintainable code', 'Transparent pricing, no hidden fees', 'Post-launch support'],
    },
    contact: {
      tag: 'Contact Us',
      title: "Let's Build Something Great",
      subtitle: "Got a project idea? Tell us about it and we'll get back to you as soon as possible.",
      name: 'Name',
      email: 'Email',
      service: 'Service',
      message: 'Message',
      send: 'Send Message',
      whatsapp: 'WhatsApp Us',
      placeholderMsg: 'Tell us about your project...',
      choose: 'Choose a service',
    },
    footer: { rights: 'All rights reserved.', tagline: 'Building the digital future, one line of code at a time.' },
  },
}

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'ms')

  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang
  }, [lang])

  const toggle = () => setLang((l) => (l === 'ms' ? 'en' : 'ms'))

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggle, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLang = () => useContext(LanguageContext)
