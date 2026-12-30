const TECH = ['React', 'Next.js', 'Node.js', 'Laravel', 'Flutter', 'React Native', 'Docker', 'Kubernetes', 'AWS', 'Google Cloud', 'Linux', 'Nginx', 'PostgreSQL', 'MongoDB', 'Firebase', 'Tailwind CSS']

export default function TechMarquee() {
  const row = [...TECH, ...TECH]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map((name, i) => (
          <span key={i} className="marquee-item">
            <span className="marquee-dot">◆</span> {name}
          </span>
        ))}
      </div>
    </div>
  )
}
