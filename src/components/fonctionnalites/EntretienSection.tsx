'use client'

import { Activity, Check, ClipboardList, Globe, Heart, Sun } from 'lucide-react'
import { AppBadge } from '@/components/shared/AppBadge'
import { BorderBeam } from '@/components/ui/border-beam'
import { useLanguage } from '@/contexts/LanguageContext'

interface Props {
  visible?: boolean
}

export default function EntretienSection({ visible = true }: Props) {
  const { lang } = useLanguage()
  const isFr = lang === 'fr'

  const OCEAN = isFr
    ? [
        {
          key: 'O',
          label: 'Ouverture',
          Icon: Globe,
          desc: 'Curiosite intellectuelle, creativite et gout pour la nouveaute.',
          pct: 82,
          level: 'Tres eleve',
          tone: 'purple',
        },
        {
          key: 'C',
          label: 'Conscience',
          Icon: ClipboardList,
          desc: "Organisation, discipline et fiabilite dans l'action.",
          pct: 74,
          level: 'Eleve',
          tone: 'purple',
        },
        {
          key: 'E',
          label: 'Extraversion',
          Icon: Sun,
          desc: 'Sociabilite, energie et aisance dans les interactions.',
          pct: 61,
          level: 'Modere',
          tone: 'purple',
        },
        {
          key: 'A',
          label: 'Agreabilite',
          Icon: Heart,
          desc: 'Altruisme, cooperation et confiance envers autrui.',
          pct: 78,
          level: 'Eleve',
          tone: 'purple',
        },
        {
          key: 'N',
          label: 'Nevrotisme',
          hint: 'plus bas = mieux',
          Icon: Activity,
          desc: 'Tendance a ressentir des emotions negatives et du stress.',
          pct: 43,
          level: 'Stable',
          tone: 'purple',
        },
      ]
    : [
        {
          key: 'O',
          label: 'Openness',
          Icon: Globe,
          desc: 'Intellectual curiosity, creativity, and taste for novelty.',
          pct: 82,
          level: 'Very high',
          tone: 'purple',
        },
        {
          key: 'C',
          label: 'Conscientiousness',
          Icon: ClipboardList,
          desc: 'Organization, discipline, and reliability in action.',
          pct: 74,
          level: 'High',
          tone: 'purple',
        },
        {
          key: 'E',
          label: 'Extraversion',
          Icon: Sun,
          desc: 'Sociability, energy, and ease in social interactions.',
          pct: 61,
          level: 'Moderate',
          tone: 'purple',
        },
        {
          key: 'A',
          label: 'Agreeableness',
          Icon: Heart,
          desc: 'Altruism, cooperation, and trust toward others.',
          pct: 78,
          level: 'High',
          tone: 'purple',
        },
        {
          key: 'N',
          label: 'Neuroticism',
          hint: 'lower is better',
          Icon: Activity,
          desc: 'Tendency to feel negative emotions and stress.',
          pct: 43,
          level: 'Stable',
          tone: 'purple',
        },
      ]

  return (
    <section className="bg-[#F8F5FF] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1100px]">
        <div className={visible ? 'fu' : ''} style={{ animationDelay: '0.2s' }}>
          <div className="relative overflow-hidden rounded-[24px] border border-[#ccb6f6] bg-white px-5 pb-5 pt-5 shadow-[0_8px_24px_rgba(90,70,150,0.08)]">
            <BorderBeam size={90} duration={6.5} colorFrom="#b793e6" colorTo="#d946ef" borderWidth={1.5} />
            <AppBadge
              size="sm"
              className="border-[#d9c7ff] bg-white text-[#6f3ee6] tracking-[0.18em]"
            >
              {isFr ? 'EXEMPLE DE RAPPORT' : 'REPORT EXAMPLE'}
            </AppBadge>

            <div className="mt-5 divide-y divide-[#ece8f8]">
              {OCEAN.map((dim) => {
                const isGreen = dim.tone === 'green'
                const trackBg = isGreen ? '#e8f7ee' : '#f2eefc'
                const fillBg = isGreen ? '#34b56b' : '#9b7bf3'

                return (
                  <div key={dim.key} className="py-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex min-w-0 items-start gap-3">
                        <span
                          className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px] border"
                          style={{
                            borderColor: isGreen ? '#98ddb2' : '#ddd4f8',
                            background: isGreen ? '#e8f9ef' : '#f2effd',
                          }}
                        >
                          <dim.Icon className="h-4.5 w-4.5" style={{ color: isGreen ? '#16a34a' : '#7c3aed' }} />
                        </span>

                        <div>
                          <p className="text-[22px] font-extrabold leading-tight text-[#2a2e62] md:text-[20px]">
                            {dim.label}
                            {dim.hint ? (
                              <span className="text-[12px] font-semibold text-[#8d90ba]"> {' '}-- {dim.hint}</span>
                            ) : null}
                          </p>
                          <p className="text-[14px] leading-[1.45] text-[#8f86bc] md:text-[13.5px]">{dim.desc}</p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2.5">
                        <AppBadge
                          size="sm"
                          className="border-[#d9c7ff] bg-white text-[#334155] font-medium tracking-[0.14em]"
                        >
                          {isGreen ? <Check className="h-4 w-4 text-[#16a34a]" /> : null}
                          {dim.level}
                        </AppBadge>
                        <span className="text-[30px] font-extrabold leading-none text-[#25295d] md:text-[26px]">{dim.pct}%</span>
                      </div>
                    </div>

                    <div className="mt-3 h-1.5 w-full rounded-full" style={{ background: trackBg }}>
                      <div
                        className="relative h-full rounded-full"
                        style={{
                          width: `${dim.pct}%`,
                          background: fillBg,
                        }}
                      >
                        <span className="absolute right-0 top-1/2 h-2.5 w-2.5 -translate-y-1/2 translate-x-1/2 rounded-full border border-white" style={{ background: fillBg }} />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
