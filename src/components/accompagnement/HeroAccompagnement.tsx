'use client'

import Link from 'next/link'
import { BlurFade } from '@/components/ui/blur-fade'
import { OrbitingCircles } from '@/components/ui/orbiting-circles'
import {
  AppBadge,
  appBadgeCtaClass,
  appBadgeCtaSecondaryClass,
} from '@/components/shared/AppBadge'
import { useLanguage } from '@/contexts/LanguageContext'
import {
  BrainCircuit,
  Building2,
  Heart,
  Handshake,
  Mic,
  MoonStar,
  Play,
  Sparkles,
  ClipboardList,
} from 'lucide-react'

const NODE_SIZE = 126

export function HeroAccompagnement() {
  const { lang, t } = useLanguage()

  const nodes = [
    {
      icon: 'mic',
      title: lang === 'fr' ? 'Entretien' : 'Interview',
      subtitle: lang === 'fr' ? 'Analyse vocale' : 'Voice analysis',
      badge: lang === 'fr' ? 'Actif' : 'Active',
    },
    {
      icon: 'clipboard',
      title: lang === 'fr' ? 'Analyse personnalité' : 'Personality analysis',
      subtitle: lang === 'fr' ? 'Profil psycho' : 'Psy profile',
    },
    {
      icon: 'heart',
      title: lang === 'fr' ? 'Bien-être global' : 'Global wellness',
      subtitle: lang === 'fr' ? 'Cette semaine' : 'This week',
      badge: '87%',
    },
    {
      icon: 'play',
      title: lang === 'fr' ? 'Vidéo de rêve' : 'Dream video',
      subtitle: lang === 'fr' ? 'Résumé IA' : 'AI summary',
      badge: 'NEW',
    },
    {
      icon: 'handshake',
      title: 'Coaching',
      subtitle: lang === 'fr' ? 'réel-smart' : 'real-smart',
    },
    {
      icon: 'moon',
      title: lang === 'fr' ? 'Analyse de rêve' : 'Dream analysis',
      subtitle: lang === 'fr' ? '4 essais' : '4 trials',
    },
  ]

  const renderNodeIcon = (icon: string) => (
    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#F3F0FF]">
      {icon === 'mic' && <Mic className="h-5 w-5 text-[#895EF8]" />}
      {icon === 'clipboard' && <ClipboardList className="h-5 w-5 text-[#895EF8]" />}
      {icon === 'heart' && <Heart className="h-5 w-5 text-[#895EF8]" />}
      {icon === 'play' && <Play className="h-5 w-5 text-[#895EF8]" />}
      {icon === 'handshake' && <Handshake className="h-5 w-5 text-[#895EF8]" />}
      {icon === 'moon' && <MoonStar className="h-5 w-5 text-[#895EF8]" />}
    </div>
  )

  const renderNode = (node: (typeof nodes)[number], index: number) => (
    <div
      key={index}
      className="relative flex h-full w-full flex-col items-center justify-center rounded-full border border-[#E9E5F5] bg-white text-center shadow-[0_14px_35px_rgba(137,94,248,0.10)]"
    >
      {node.badge && (
        <div className="absolute -right-2 -top-2 rounded-full bg-[#895EF8] px-2.5 py-1 text-[10px] font-bold text-white shadow-[0_8px_18px_rgba(137,94,248,0.25)]">
          {node.badge}
        </div>
      )}

      {renderNodeIcon(node.icon)}

      <p className="max-w-[108px] px-1 font-[family-name:var(--font-zain)] text-[13px] font-normal leading-[1.15] text-[#1F0A4E]">
        {node.title}
      </p>

      <p className="mt-1 max-w-[108px] px-1 font-[family-name:var(--font-zain)] text-[11px] font-normal leading-tight text-[#6B7280]">
        {node.subtitle}
      </p>
    </div>
  )

  return (
    <section className="relative w-full overflow-hidden bg-transparent px-6 pb-16 pt-14 font-[family-name:var(--font-zain)] sm:pt-16 lg:pt-20">
      <div className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(circle_at_24%_20%,rgba(137,94,248,0.08),transparent_34%),radial-gradient(circle_at_82%_48%,rgba(137,94,248,0.10),transparent_36%)]" />

      <div className="relative z-10 mx-auto grid max-w-[1540px] gap-10 lg:grid-cols-[minmax(0,820px)_minmax(520px,1fr)] lg:items-center lg:gap-12 xl:gap-16">
        {/* Texte à gauche */}
        <div className="order-1 max-w-[900px]">
          <BlurFade delay={0.15} inView>
            <AppBadge className="rounded-full border-[#895EF8]/45 bg-white px-5 py-2 font-[family-name:var(--font-zain)] text-[13px] font-bold text-[#895EF8] shadow-[0_8px_22px_rgba(137,94,248,0.08)]">
              {t.hero.badge}
            </AppBadge>
          </BlurFade>

          <BlurFade delay={0.25} inView>
            <h1 className="mt-8 max-w-[980px] font-[family-name:var(--font-zain)] text-[42px] font-bold leading-[1.12] tracking-[-0.04em] text-[#3B2A5A] sm:text-[52px] lg:text-[58px] xl:text-[64px]">
              {lang === 'fr' ? (
                <>
                  <span className="block whitespace-nowrap">
                    <span className="bg-gradient-to-r from-[#895EF8] to-[#A987FF] bg-clip-text text-transparent">
                      Mindly
                    </span>
                    , une cellule d&apos;écoute
                  </span>

                  <span className="block">pour les étudiants</span>
                </>
              ) : (
                <>
                  <span className="block whitespace-nowrap">
                    <span className="bg-gradient-to-r from-[#895EF8] to-[#A987FF] bg-clip-text text-transparent">
                      Mindly
                    </span>
                    , a listening space
                  </span>

                  <span className="block">for students</span>
                </>
              )}
            </h1>
          </BlurFade>

          <BlurFade delay={0.3} inView>
            <p className="mt-4 font-[family-name:var(--font-zain)] text-[21px] font-bold tracking-[-0.01em] text-[#6B7280] sm:text-[23px]">
              {lang === 'fr'
                ? "Accompagnement intelligent avec l’IA."
                : 'Intelligent support powered by AI.'}
            </p>
          </BlurFade>

          <BlurFade delay={0.35} inView>
            <div className="mt-6 overflow-x-auto pb-1">
              <div className="flex min-w-max flex-nowrap gap-4">
                <div className="inline-flex items-center gap-2 whitespace-nowrap rounded-2xl border border-[#E9E5F5] bg-white px-5 py-3 font-[family-name:var(--font-zain)] text-[15px] font-normal tracking-[-0.01em] text-[#895EF8] shadow-[0_10px_25px_rgba(137,94,248,0.08)]">
                  <Building2 className="h-4 w-4 text-[#895EF8]" />
                  <span>ESSTHS · Sousse</span>
                </div>

                <div className="inline-flex items-center gap-2 whitespace-nowrap rounded-2xl border border-[#E9E5F5] bg-white px-5 py-3 font-[family-name:var(--font-zain)] text-[15px] font-normal tracking-[-0.01em] text-[#895EF8] shadow-[0_10px_25px_rgba(137,94,248,0.08)]">
                  <Heart className="h-4 w-4 text-[#895EF8]" />
                  <span>{lang === 'fr' ? '100% gratuit' : '100% free'}</span>
                </div>

                <div className="inline-flex items-center gap-2 whitespace-nowrap rounded-2xl border border-[#E9E5F5] bg-white px-5 py-3 font-[family-name:var(--font-zain)] text-[15px] font-normal tracking-[-0.01em] text-[#895EF8] shadow-[0_10px_25px_rgba(137,94,248,0.08)]">
                  <Sparkles className="h-4 w-4 text-[#895EF8]" />
                  <span>{lang === 'fr' ? 'IA intégrée' : 'Integrated AI'}</span>
                </div>
              </div>
            </div>
          </BlurFade>

          <BlurFade delay={0.45} inView>
            <p className="mt-7 max-w-[780px] font-[family-name:var(--font-zain)] text-[19px] font-bold leading-[1.9] tracking-[-0.01em] text-[#1F0A4E] sm:text-[21px]">
              {lang === 'fr' ? (
                <>
                  Une plateforme innovante dédiée au{' '}
                  <strong className="font-bold text-[#1F0A4E]">bien-être étudiant</strong>,
                  reliant les étudiants à des{' '}
                  <strong className="font-bold text-[#1F0A4E]">
                    professionnels certifiés
                  </strong>{' '}
                  tout en s&apos;appuyant sur l&apos;intelligence artificielle pour offrir un
                  accompagnement personnalisé.
                </>
              ) : (
                <>
                  An innovative platform dedicated to{' '}
                  <strong className="font-bold text-[#1F0A4E]">student wellness</strong>,
                  connecting students with{' '}
                  <strong className="font-bold text-[#1F0A4E]">
                    certified professionals
                  </strong>{' '}
                  while using artificial intelligence to provide personalized support.
                </>
              )}
            </p>
          </BlurFade>

          <BlurFade delay={0.55} inView>
            <div className="mt-8">
              <div className="flex flex-wrap gap-5">
                <AppBadge asChild size="md" className={appBadgeCtaClass}>
                  <Link href="/se-connecter">{t.hero.ctaMain}</Link>
                </AppBadge>

                <AppBadge asChild size="md" className={appBadgeCtaSecondaryClass}>
                  <Link href="/fonctionnalites">
                    {t.hero.ctaSecondary}
                  </Link>
                </AppBadge>
              </div>
            </div>
          </BlurFade>
        </div>

        {/* Diagramme à droite */}
        <BlurFade
          delay={0.2}
          inView
          className="relative order-2 flex h-[560px] w-full items-center justify-center lg:h-[610px] lg:translate-x-12 xl:translate-x-20"
        >
          <svg
            className="pointer-events-none absolute h-[570px] w-[570px] lg:h-[610px] lg:w-[610px]"
            viewBox="0 0 620 620"
            fill="none"
          >
            <circle
              cx="310"
              cy="310"
              r="242"
              stroke="#895EF8"
              strokeWidth="1.8"
              strokeDasharray="5 8"
              opacity="0.35"
            />
            <circle
              cx="310"
              cy="310"
              r="184"
              stroke="#895EF8"
              strokeWidth="1.5"
              strokeDasharray="4 8"
              opacity="0.25"
            />
          </svg>

          <div className="absolute z-20 flex h-[118px] w-[118px] items-center justify-center rounded-full border border-[#E9E5F5] bg-[radial-gradient(circle,#CDBBFF_0%,#A987FF_48%,#895EF8_100%)] shadow-[0_22px_45px_rgba(137,94,248,0.34)]">
            <div className="absolute inset-2 rounded-full border border-white/35" />
            <div className="absolute inset-5 rounded-full border border-white/25" />
            <BrainCircuit className="relative h-12 w-12 text-white" />
          </div>

          <OrbitingCircles
            radius={242}
            duration={36}
            iconSize={NODE_SIZE}
            path={false}
            className="z-10"
          >
            {nodes.slice(0, 3).map(renderNode)}
          </OrbitingCircles>

          <OrbitingCircles
            radius={184}
            reverse
            duration={30}
            iconSize={NODE_SIZE}
            path={false}
            className="z-10"
          >
            {nodes.slice(3).map(renderNode)}
          </OrbitingCircles>
        </BlurFade>
      </div>

    </section>
  )
}
