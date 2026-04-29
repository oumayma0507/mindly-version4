// PREVIEW ONLY - Ne pas utiliser en production
//
// ANIMATION : CountUp (ReactBits) — alias NumberTicker (MagicUI)
// ÉLÉMENT   : Les chiffres 2500+, 97%, 3+ dans HeroAPropos (StatsAPropos section)
// OÙ APPLIQUER DANS LE VRAI CODE :
//   Fichier : src/components/a-propos/HeroAPropos.tsx (les <p> avec les chiffres)
//   OU      : src/components/a-propos/StatsAPropos.tsx
//   Remplacer les <p> statiques par <CountUp> pour chaque valeur numérique.
//   Copier la fonction CountUp en haut du fichier.
//   Installer : rien (utilise Intersection Observer natif du navigateur)
//
// EFFET : les nombres comptent de 0 jusqu'à leur valeur cible quand ils entrent dans l'écran

'use client'

import { useEffect, useRef, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'

// ─── Composant CountUp (à copier dans le vrai fichier) ───────────────────────
function CountUp({
  to,
  suffix = '',
  duration = 1800,
  className,
}: {
  to: number
  suffix?: string
  duration?: number
  className?: string
}) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const startTime = performance.now()

          const tick = (now: number) => {
            const elapsed = now - startTime
            const progress = Math.min(elapsed / duration, 1)
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3)
            setCount(Math.round(eased * to))
            if (progress < 1) requestAnimationFrame(tick)
          }

          requestAnimationFrame(tick)
        }
      },
      { threshold: 0.5 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [to, duration])

  return (
    <span ref={ref} className={className}>
      {count}
      {suffix}
    </span>
  )
}
// ──────────────────────────────────────────────────────────────────────────────

// ─── Version améliorée de StatsAPropos ───────────────────────────────────────
const stats = [
  { valeurNum: 500, suffix: '+', label: 'Étudiants accompagnés' },
  { valeurNum: 120, suffix: '+', label: 'Psychologues partenaires' },
  { valeurNum: 98, suffix: '%', label: 'Taux de satisfaction' },
]

export function StatsAProposAvecCountUp() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((s) => (
          <Card
            key={s.label}
            className="bg-white/80 border border-white/70 rounded-2xl shadow-sm text-center"
          >
            <CardContent className="p-6 space-y-1">
              {/* ▼▼▼ CHANGEMENT : <p> statique → <CountUp> animé ▼▼▼ */}
              <p className="text-3xl font-extrabold text-[#b793e6]">
                <CountUp to={s.valeurNum} suffix={s.suffix} duration={1600} />
              </p>
              {/* ▲▲▲ FIN DU CHANGEMENT ▲▲▲ */}
              <p className="text-sm text-[#b793e6]">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}

// ─── Version pour HeroAPropos (chiffres 2500+, 97%, 3+) ──────────────────────
// OÙ : src/components/a-propos/HeroAPropos.tsx lignes 57-73
// Remplacer :
//   <p className='text-[32px] font-extrabold ...'>2500<span ...>+</span></p>
// Par :
//   <p className='text-[32px] font-extrabold ...'><CountUp to={2500} suffix="+" /></p>

export function HeroStatsAvecCountUp() {
  return (
    <div className='mt-5 grid overflow-hidden rounded-[16px] border border-[#dfcde6] bg-[#b793e6] sm:grid-cols-3'>
      <div className='px-3 py-3.5 text-center sm:border-r sm:border-[#b793e6]'>
        {/* ▼▼▼ CHANGEMENT ▼▼▼ */}
        <p className='text-[32px] font-extrabold leading-none text-[#1f1f3c] sm:text-[36px]'>
          <CountUp to={2500} suffix="+" duration={2000} />
        </p>
        {/* ▲▲▲ FIN ▲▲▲ */}
        <p className='mt-1.5 text-[13px] font-semibold text-[#b793e6]'>Étudiants</p>
      </div>
      <div className='px-3 py-3.5 text-center sm:border-r sm:border-[#b793e6]'>
        {/* ▼▼▼ CHANGEMENT ▼▼▼ */}
        <p className='text-[32px] font-extrabold leading-none text-[#1f1f3c] sm:text-[36px]'>
          <CountUp to={97} suffix="%" duration={1800} />
        </p>
        {/* ▲▲▲ FIN ▲▲▲ */}
        <p className='mt-1.5 text-[13px] font-semibold text-[#b793e6]'>Satisfaction</p>
      </div>
      <div className='px-3 py-3.5 text-center'>
        {/* ▼▼▼ CHANGEMENT ▼▼▼ */}
        <p className='text-[32px] font-extrabold leading-none text-[#1f1f3c] sm:text-[36px]'>
          <CountUp to={3} suffix="+" duration={1000} />
        </p>
        {/* ▲▲▲ FIN ▲▲▲ */}
        <p className='mt-1.5 text-[13px] font-semibold text-[#b793e6]'>Universités</p>
      </div>
    </div>
  )
}
