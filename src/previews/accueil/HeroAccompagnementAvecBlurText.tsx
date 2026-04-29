// PREVIEW ONLY - Ne pas utiliser en production
//
// ANIMATION : BlurText (ReactBits)
// ÉLÉMENT   : Le titre h1 de HeroAccompagnement
// OÙ APPLIQUER DANS LE VRAI CODE :
//   Fichier : src/components/accompagnement/HeroAccompagnement.tsx
//   Remplacer le <h1> (lignes 147-153) par le <h1> avec <BlurText> ci-dessous.
//   Copier aussi la fonction BlurText en haut du fichier.
//   Installer : rien (utilise motion déjà installé)
//
// DIFFÉRENCE vs BlurFade existant :
//   BlurFade → floute le BLOC entier en une fois
//   BlurText → floute chaque MOT séparément, un par un → effet cascade dramatique

'use client'

import Link from 'next/link'
import { motion } from 'motion/react'
import { BlurFade } from '@/components/ui/blur-fade'

// ─── Composant BlurText (à copier dans le vrai fichier) ───────────────────────
function BlurText({
  text,
  className,
  delay = 0,
  wordDelay = 0.08,
}: {
  text: string
  className?: string
  delay?: number
  wordDelay?: number
}) {
  const words = text.split(' ')
  return (
    <span className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, filter: 'blur(12px)', y: 10 }}
          animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          transition={{
            delay: delay + i * wordDelay,
            duration: 0.55,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="inline-block"
          style={{ marginRight: '0.28em' }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  )
}
// ──────────────────────────────────────────────────────────────────────────────

function toRad(deg: number) {
  return (deg * Math.PI) / 180
}

const R = 195

const bubbles = [
  {
    angle: -90,
    size: 116,
    border: '#b793e6',
    bg: 'rgba(239,231,255,0.92)',
    shadow: 'rgba(139,99,245,0.15)',
    content: (
      <div className="flex h-full flex-col items-center justify-center text-center px-2">
        <div className="mb-1 text-[24px]">🎤</div>
        <p className="text-[11px] font-extrabold leading-none text-[#b793e6]">Entretien</p>
        <p className="mt-1 text-[12px] text-[#6f62a6]">Analyse vocale</p>
      </div>
    ),
    badge: (
      <div className="absolute -right-1 -top-2 inline-flex items-center gap-1 rounded-full bg-[#0dbf72] px-2 py-0.5 text-[10px] font-bold text-white">
        <span className="h-1.5 w-1.5 rounded-full bg-white" />
        Actif
      </div>
    ),
  },
  {
    angle: -30,
    size: 116,
    border: '#c888d8',
    bg: 'rgba(232,219,255,0.92)',
    shadow: 'rgba(139,99,245,0.15)',
    content: (
      <div className="flex h-full flex-col items-center justify-center text-center px-2">
        <div className="mb-1 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#b793e6] to-[#b474ff] text-[10px] font-bold leading-tight text-white">
          Big
          <br />
          Five
        </div>
        <p className="text-[11px] font-extrabold leading-none text-[#b793e6]">Analyse personnalité</p>
        <p className="mt-1 text-[12px] text-[#6f62a6]">Profil psycho</p>
      </div>
    ),
  },
  {
    angle: 30,
    size: 116,
    border: '#72e2b2',
    bg: 'rgba(218,248,234,0.92)',
    shadow: 'rgba(80,174,131,0.15)',
    content: (
      <div className="flex h-full flex-col items-center justify-center text-center px-2">
        <div className="mb-1 text-[24px]">💚</div>
        <p className="text-[11px] font-extrabold leading-tight text-[#0f7a53]">Bien-être global</p>
        <p className="text-[12px] text-[#4e8d74]">Cette semaine</p>
      </div>
    ),
    badge: (
      <div className="absolute -right-1 -top-2 rounded-full bg-[#b793e6] px-2 py-0.5 text-[10px] font-bold text-white">
        87%
      </div>
    ),
  },
  {
    angle: 90,
    size: 116,
    border: '#f3a7c8',
    bg: 'rgba(255,230,240,0.92)',
    shadow: 'rgba(228,100,162,0.15)',
    content: (
      <div className="flex h-full flex-col items-center justify-center text-center px-2">
        <div className="mb-1 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#e56ea4] to-[#f197bf] text-[16px] text-white">
          ▶
        </div>
        <p className="text-[11px] font-extrabold leading-none text-[#a0316d]">Vidéo de rêve</p>
        <p className="mt-1 text-[12px] text-[#c66a95]">Résumé IA</p>
      </div>
    ),
    badge: (
      <div className="absolute -right-1 -top-2 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#e56ea4] to-[#f197bf] px-2 py-0.5 text-[10px] font-bold text-white">
        ✦ NEW
      </div>
    ),
  },
  {
    angle: 150,
    size: 116,
    border: '#f0c87a',
    bg: 'rgba(255,240,217,0.92)',
    shadow: 'rgba(243,156,51,0.15)',
    content: (
      <div className="flex h-full flex-col items-center justify-center text-center px-2">
        <div className="mb-1 text-[22px]">🤝</div>
        <p className="text-[11px] font-extrabold leading-none text-[#8b4d00]">Coaching</p>
        <p className="mt-1 text-[12px] text-[#ef8f2b]">réel / smart</p>
      </div>
    ),
  },
  {
    angle: 210,
    size: 116,
    border: '#b793e6',
    bg: 'rgba(240,231,255,0.92)',
    shadow: 'rgba(139,99,245,0.12)',
    content: (
      <div className="flex h-full flex-col items-center justify-center text-center px-2">
        <div className="mb-1 text-[22px]">🌙</div>
        <p className="text-[11px] font-extrabold leading-tight text-[#b793e6]">Analyse de rêve</p>
        <p className="text-[12px] font-bold text-[#7a4df4]">4 essais</p>
      </div>
    ),
  },
]

export function HeroAccompagnementAvecBlurText() {
  return (
    <>
      <style>{`
        @keyframes orbit { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes counter-orbit { from { transform: rotate(0deg); } to { transform: rotate(-360deg); } }
        .orbit-ring { animation: orbit 28s linear infinite; transform-origin: center center; }
        .orbit-ring:hover { animation-play-state: paused; }
        .bubble-counter { animation: counter-orbit 28s linear infinite; transform-origin: center center; }
        .orbit-ring:hover .bubble-counter { animation-play-state: paused; }
      `}</style>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:items-center">

          {/* ── GAUCHE : texte avec BlurText sur le h1 ── */}
          <div>

            {/* ▼▼▼ CHANGEMENT : h1 avec BlurText mot par mot ▼▼▼ */}
            <h1 className="max-w-[18ch] text-4xl font-serif font-bold leading-[1.15] tracking-tight text-[#b793e6] lg:text-5xl">
              <motion.span
                className="bg-gradient-to-r from-[#faf7fd] to-[#ede0f8] bg-clip-text text-transparent inline-block"
                initial={{ opacity: 0, filter: 'blur(12px)', scale: 0.95 }}
                animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              >
                Mindly
              </motion.span>
              {' '}
              <BlurText
                text="· une cellule d'écoute et d'accompagnement à l'ESSTHS"
                delay={0.2}
                wordDelay={0.07}
              />
            </h1>
            {/* ▲▲▲ FIN DU CHANGEMENT ▲▲▲ */}

            <BlurFade delay={0.25 * 2} inView>
              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#b793e6]/20 bg-[#b793e6]/10 px-4 py-1.5 text-[#b793e6] shadow-sm">
                <span className="h-2 w-2 rounded-full bg-gradient-to-br from-[#faf7fd] to-[#ede0f8]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.16em]">
                  Solution de bien-être étudiant
                </span>
              </div>
            </BlurFade>

            <BlurFade delay={0.25 * 3} inView>
              <p className="mt-6 text-base leading-relaxed text-[#b793e6]">
                Une plateforme innovante dédiée au bien-être étudiant, reliant les étudiants à des
                professionnels certifiés tout en s&apos;appuyant sur l&apos;intelligence artificielle pour
                offrir un accompagnement personnalisé.
              </p>
            </BlurFade>

            <BlurFade delay={0.25 * 4} inView>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/se-connecter"
                  className="rounded-xl bg-gradient-to-r from-[#b793e6] to-[#b060f0] px-6 py-3 text-sm font-bold text-white transition hover:opacity-90"
                >
                  Découvrir mon espace -&gt;
                </Link>
                <Link
                  href="/fonctionnalites"
                  className="rounded-xl border border-[#b793e6]/28 px-6 py-3 text-sm font-semibold text-[#b793e6] transition hover:bg-[#b793e6]/8"
                >
                  Voir les fonctionnalités
                </Link>
              </div>
            </BlurFade>
          </div>

          {/* ── DROITE : diagramme (identique à l'original) ── */}
          <BlurFade
            delay={0.25 * 3}
            inView
            className="relative flex h-[580px] w-full items-center justify-center"
          >
            <div className="pointer-events-none absolute inset-0 rounded-[36px] bg-[radial-gradient(circle_at_center,rgba(146,98,245,0.12)_0%,rgba(146,98,245,0.04)_44%,rgba(146,98,245,0)_75%)]" />
            <div className="pointer-events-none absolute h-[430px] w-[430px] rounded-full border border-dashed border-[#b793e6]/35" />
            <div className="pointer-events-none absolute h-[320px] w-[320px] rounded-full border border-dashed border-[#b793e6]/35" />
            <div className="pointer-events-none absolute h-[190px] w-[190px] rounded-full border border-[#c89ad4]/50" />
            <div className="pointer-events-none absolute h-[130px] w-[130px] rounded-full border border-[#c89ad4]/55" />
            <svg className="pointer-events-none absolute h-[470px] w-[470px]" viewBox="0 0 470 470" fill="none">
              {bubbles.map((b, i) => {
                const cx = 235 + R * Math.cos(toRad(b.angle))
                const cy = 235 + R * Math.sin(toRad(b.angle))
                return <line key={i} x1="235" y1="235" x2={cx} y2={cy} stroke="#b793e6" strokeWidth="1.5" strokeOpacity="0.4" />
              })}
            </svg>
            <div className="absolute z-20 flex h-[78px] w-[78px] items-center justify-center rounded-full bg-gradient-to-br from-[#faf7fd] via-[#f0e5fa] to-[#ede0f8] text-[34px] shadow-[0_20px_45px_rgba(139,99,245,0.28)]">
              🧠
            </div>
            <div className="orbit-ring absolute" style={{ width: R * 2 + 120, height: R * 2 + 120 }}>
              {bubbles.map((b, i) => {
                const x = R * Math.cos(toRad(b.angle))
                const y = R * Math.sin(toRad(b.angle))
                return (
                  <div key={i} className="absolute" style={{ width: b.size, height: b.size, left: '50%', top: '50%', transform: `translate(calc(${x}px - 50%), calc(${y}px - 50%))` }}>
                    <div className="bubble-counter relative h-full w-full rounded-full border-2 cursor-pointer transition-transform hover:scale-110" style={{ borderColor: b.border, background: b.bg, boxShadow: `0 8px 24px ${b.shadow}` }}>
                      {b.content}
                      {b.badge}
                    </div>
                  </div>
                )
              })}
            </div>
            <div className="absolute bottom-[30px] left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#5c26ce] to-[#7f3dee] px-6 py-2 text-[10px] font-semibold text-white shadow-[0_8px_18px_rgba(92,38,206,0.3)]">
              <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-[#90f3cf]" />
              IA Mindly - Analyse en temps réel
            </div>
          </BlurFade>

        </div>
      </section>
    </>
  )
}
