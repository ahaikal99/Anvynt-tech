import { useEffect, useRef } from 'react'

// Rangkaian partikel bergerak yang bertindak balas terhadap tetikus
export default function ParticleBackground() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let w, h, particles, raf
    const mouse = { x: -9999, y: -9999 }
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const init = () => {
      w = canvas.width = window.innerWidth * dpr
      h = canvas.height = window.innerHeight * dpr
      canvas.style.width = window.innerWidth + 'px'
      canvas.style.height = window.innerHeight + 'px'
      const count = Math.min(110, Math.floor((window.innerWidth * window.innerHeight) / 14000))
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35 * dpr,
        vy: (Math.random() - 0.5) * 0.35 * dpr,
        r: (Math.random() * 1.6 + 0.6) * dpr,
        hue: Math.random() > 0.5 ? 190 : 275,
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      const linkDist = 130 * dpr
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > w) p.vx *= -1
        if (p.y < 0 || p.y > h) p.vy *= -1

        // tolak dari tetikus
        const dxm = p.x - mouse.x * dpr
        const dym = p.y - mouse.y * dpr
        const dm = Math.hypot(dxm, dym)
        if (dm < 120 * dpr) {
          p.x += (dxm / dm) * 1.2
          p.y += (dym / dm) * 1.2
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `hsla(${p.hue}, 90%, 65%, 0.8)`
        ctx.fill()

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]
          const d = Math.hypot(p.x - q.x, p.y - q.y)
          if (d < linkDist) {
            ctx.strokeStyle = `hsla(${(p.hue + q.hue) / 2}, 90%, 65%, ${0.18 * (1 - d / linkDist)})`
            ctx.lineWidth = dpr * 0.8
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.stroke()
          }
        }
      }
      raf = requestAnimationFrame(draw)
    }

    const onMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY }
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999 }

    init()
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) { draw(); cancelAnimationFrame(raf) } else draw()

    window.addEventListener('resize', init)
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseout', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', init)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseout', onLeave)
    }
  }, [])

  return <canvas ref={ref} className="particles" aria-hidden="true" />
}
