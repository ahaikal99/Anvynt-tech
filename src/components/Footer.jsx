import { useLang } from '../i18n.jsx'

export default function Footer() {
  const { t } = useLang()
  return (
    <footer className="footer">
      <div className="footer-big">ANVYNT</div>
      <div className="container footer-inner">
        <img className="footer-logo" src="/logo-full.png" alt="Anvynt Technologies" />
        <p>{t.footer.tagline}</p>
        <small>© {new Date().getFullYear()} Anvynt Technologies. {t.footer.rights}</small>
      </div>
    </footer>
  )
}
