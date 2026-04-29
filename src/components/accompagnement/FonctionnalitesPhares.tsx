import Link from 'next/link'
import { Bot, Check, Handshake, Mic, MoonStar } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const features = [
  {
    Icon: Bot,
    badge: 'Smart Coaching',
    pillClass: 'text-[#b793e6] bg-[#b793e6] border-[#b793e6]/20',
    bgClass: 'bg-white',
    title: 'Coaching intelligent par IA',
    desc: 'Notre IA analyse votre profil et vos objectifs pour un plan de coaching personnalisé — disponible 24h/24.',
    points: [
      'Plan de progression généré automatiquement',
      'Objectifs SMART suivis en temps réel',
      'Recommandations adaptées à votre rythme',
      'Alertes et rappels intelligents',
    ],
    footerText: 'Disponible à tout moment',
    footerLink: 'En savoir plus ?',
    href: '/fonctionnalites',
    dotClass: 'from-[#faf7fd] to-[#ede0f8]',
    isNew: false,
  },
  {
    Icon: Handshake,
    badge: 'Coaching Réel',
    pillClass: 'text-[#b793e6] bg-[#b793e6] border-[#b793e6]/20',
    bgClass: 'bg-gradient-to-br from-[#faf7fd] to-[#ede0f8]',
    title: 'Accompagnement par un coach certifié',
    desc: 'Connectez-vous avec nos 5 coachs certifiés spécialisés en accompagnement éducatif.',
    points: [
      'Séances individuelles avec un coach dédié',
      'Plans adaptés au stress des examens',
      'Suivi et compte-rendu après chaque séance',
      'Communication sécurisée intégrée',
    ],
    footerText: '5 coachs certifiés disponibles',
    footerLink: "Rencontrer l'équipe ?",
    href: '/connexion',
    dotClass: 'from-[#faf7fd] to-[#ede0f8]',
    isNew: false,
  },
  {
    Icon: Mic,
    badge: 'Entretien IA',
    pillClass: 'text-[#4a60c8] bg-[#b793e6]/10 border-[#b793e6]/20',
    bgClass: 'bg-gradient-to-br from-[#f0f5ff] to-[#e8f0ff]',
    title: 'Entretien intelligent Big Five',
    desc: 'Répondez à 5 questions par écrit ou à voix haute. Notre IA génère une analyse Big Five complète avec recommandations téléchargeables.',
    points: [
      'Réponse vocale ou écrite — à votre choix',
      'Analyse émotionnelle et psychologique complète',
      'Rapport Big Five généré instantanément par IA',
      'Rapport téléchargeable et partageable',
    ],
    footerText: 'Disponible pour les étudiants',
    footerLink: 'Essayer maintenant ?',
    href: '/connexion',
    dotClass: 'from-[#b793e6] to-[#c888d8]',
    isNew: false,
  },
  {
    Icon: MoonStar,
    badge: 'Analyse de rêves',
    pillClass: 'text-[#b03060] bg-[#e06090]/10 border-[#e06090]/20',
    bgClass: 'bg-gradient-to-br from-[#fff5f8] to-[#ffe8f0]',
    title: 'Journal de rêves & vidéo IA',
    desc: 'Écrivez vos rêves chaque matin. Notre IA analyse vos patterns émotionnels et crée une vidéo résumé personnalisée de votre parcours.',
    points: [
      'Journal de rêves intelligent avec analyse IA',
      'Détection de patterns émotionnels récurrents',
      'Synthèses hebdomadaires générées automatiquement',
      'Création de vidéo résumé de votre évolution',
    ],
    footerText: 'Partageable avec votre psychologue',
    footerLink: 'Découvrir ?',
    href: '/connexion',
    dotClass: 'from-[#e06090] to-[#f090b0]',
    isNew: true,
  },
]

export function FonctionnalitesPhares() {
  return (
    <section className="relative overflow-hidden bg-[#F8F5FF] px-6 py-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_24%_20%,rgba(137,94,248,0.08),transparent_34%),radial-gradient(circle_at_82%_48%,rgba(137,94,248,0.10),transparent_36%)]" />
      <div className="relative z-10 mx-auto max-w-5xl space-y-6">
      <div>
        <div className="mb-4 inline-flex rounded-full border border-[#b793e6]/20 bg-white/80 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#b793e6]">
          Fonctionnalités phares
        </div>
        <h2 className="text-3xl font-extrabold text-[#3B2A5A]">
          Ce que fait{' '}
          <span className="bg-gradient-to-r from-[#895EF8] to-[#A987FF] bg-clip-text text-transparent">
            Mindly
          </span>{' '}
          pour vous
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#b793e6]">
          Quatre fonctionnalités intelligentes pour un accompagnement complet, personnalisé et innovant.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {features.map((feature) => (
          <Card key={feature.title} className={`rounded-2xl border border-white/70 ${feature.bgClass} shadow-sm`}>
            <CardContent className="space-y-4 p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f3ebff]">
                  <feature.Icon className="h-5 w-5 text-[#5b3fe6]" />
                </div>
                <div className={`rounded-full border px-3 py-1 text-[9px] font-bold uppercase tracking-widest ${feature.pillClass}`}>
                  {feature.badge}
                </div>
              </div>

              <div>
                <h3 className="mb-2 text-base font-bold text-[#3B2A5A]">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-[#7a5890]">{feature.desc}</p>
              </div>

              <div className="h-px bg-[#b793e6]/08" />

              <div className="space-y-2.5">
                {feature.points.map((point) => (
                  <div key={point} className="flex items-start gap-2.5 text-xs leading-snug text-[#b793e6]">
                    <span className={`mt-0.5 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-gradient-to-br ${feature.dotClass} text-white`}>
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div className="mt-2 flex items-center justify-between border-t border-[#b793e6]/08 pt-2 text-[11px]">
                <span className="font-medium text-[#b793e6]">{feature.footerText}</span>
                <Link
                  href={feature.href}
                  className={`rounded-full border px-3 py-1 font-bold ${feature.isNew ? 'border-[#e06090]/20 bg-[#e06090]/08 text-[#b03060]' : 'border-[#b793e6]/20 bg-white/80 text-[#b793e6]'}`}
                >
                  {feature.footerLink}
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      </div>
    </section>
  )
}
