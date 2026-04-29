import type { ReactNode } from 'react'
import {
  AlertTriangle,
  Bot,
  Brain,
  CalendarCheck,
  Download,
  FileText,
  HeartPulse,
  Lock,
  MessageCircle,
  Moon,
  Sparkles,
  UserRoundCheck,
  Video,
} from 'lucide-react'

type FeatureCard = {
  number: string
  title: string
  tagline: string
  icon: ReactNode
  footer: string
  status: string
  statusClass?: string
  featured?: boolean
  subs: {
    icon: ReactNode
    title: string
    description: string
  }[]
}

const features: FeatureCard[] = [
  {
    number: '01',
    title: 'Entretien Big Five',
    tagline: "Connais-toi toi-même grâce à l'IA",
    icon: <Brain className="h-5 w-5" />,
    footer: 'IA · PDF',
    status: 'GRATUIT',
    statusClass: 'bg-[#DCFCE7] text-[#15803D]',
    subs: [
      {
        icon: <Bot className="h-4 w-4" />,
        title: 'Entretien IA adaptatif',
        description: 'Un échange guidé qui ajuste ses questions à ton profil.',
      },
      {
        icon: <FileText className="h-4 w-4" />,
        title: 'Rapport de personnalité',
        description: 'Une synthèse claire de tes traits et besoins.',
      },
      {
        icon: <Download className="h-4 w-4" />,
        title: 'Export PDF',
        description: 'Un document propre, prêt à consulter ou partager.',
      },
    ],
  },
  {
    number: '02',
    title: 'Journal de rêves',
    tagline: 'Explore ton inconscient chaque nuit',
    icon: <Moon className="h-5 w-5" />,
    footer: 'IA · Vidéo',
    status: 'EXCLUSIF',
    subs: [
      {
        icon: <FileText className="h-4 w-4" />,
        title: 'Écris ton rêve',
        description: 'Capture les détails importants dès le réveil.',
      },
      {
        icon: <Sparkles className="h-4 w-4" />,
        title: 'Analyse symbolique',
        description: 'Repère les émotions et symboles récurrents.',
      },
      {
        icon: <Video className="h-4 w-4" />,
        title: 'Vidéo illustrée',
        description: 'Transforme ton rêve en récit visuel généré par IA.',
      },
    ],
  },
  {
    number: '03',
    title: 'Chat avec un coach',
    tagline: 'Un soutien humain ou IA quand tu en as besoin',
    icon: <MessageCircle className="h-5 w-5" />,
    footer: 'Humain · IA',
    status: 'LIVE',
    statusClass: 'bg-[#DCFCE7] text-[#15803D]',
    subs: [
      {
        icon: <Bot className="h-4 w-4" />,
        title: 'Smart Coach IA',
        description: 'Des réponses rapides pour traverser les moments difficiles.',
      },
      {
        icon: <UserRoundCheck className="h-4 w-4" />,
        title: 'Coach humain certifié',
        description: 'Un accompagnement bienveillant quand tu veux parler.',
      },
      {
        icon: <Lock className="h-4 w-4" />,
        title: '100% confidentiel',
        description: 'Tes échanges restent protégés et privés.',
      },
    ],
  },
  {
    number: '04',
    title: 'RDV Psychologue',
    tagline: 'Une aide prioritaire quand la situation devient critique',
    icon: <HeartPulse className="h-5 w-5" />,
    footer: 'Prioritaire',
    status: 'URGENT',
    statusClass: 'bg-[#FEE2E2] text-[#B91C1C]',
    subs: [
      {
        icon: <AlertTriangle className="h-4 w-4" />,
        title: 'Détection de crise',
        description: "Les signaux d'alerte sont mieux identifiés.",
      },
      {
        icon: <CalendarCheck className="h-4 w-4" />,
        title: 'Prise de RDV',
        description: 'Des créneaux pour obtenir une aide rapidement.',
      },
      {
        icon: <HeartPulse className="h-4 w-4" />,
        title: 'Suivi post-consultation',
        description: 'Une continuité après le rendez-vous psychologique.',
      },
    ],
  },
]

function IconBubble({ children, featured = false }: { children: ReactNode; featured?: boolean }) {
  return (
    <span
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] ${
        featured ? 'bg-white/16 text-white' : 'bg-[#EBE3FD] text-[#895EF8]'
      }`}
    >
      {children}
    </span>
  )
}

export default function FonctionnalitePhare() {
  return (
    <section className="relative overflow-hidden bg-transparent px-6 py-20 sm:px-10 lg:px-14">
      <div className="relative z-10 mx-auto max-w-[1280px] font-[family-name:var(--font-zain)]">
        <div className="mb-12 text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4C5FB] bg-white/85 px-5 py-2 text-[13px] font-bold leading-none text-[#895EF8] shadow-[0_10px_26px_rgba(137,94,248,0.10)]">
            <span className="h-2 w-2 rounded-full bg-[#895EF8]" />
            Espace Étudiant
          </span>

          <h2 className="mt-5 whitespace-nowrap text-[42px] font-bold leading-[1.03] tracking-[-0.035em] text-[#1A0F3C] sm:text-[54px] lg:text-[62px]">
            4 fonctionnalités pensées pour toi
          </h2>

          <p className="mt-5 max-w-[780px] text-[19px] font-bold leading-[1.9] tracking-[-0.01em] text-[#1F0A4E] sm:text-[21px]">
            De l&apos;analyse de personnalité à la prise en charge urgente, Mindly couvre chaque
            étape de ton bien-être.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-4">
          {features.map((feature, index) => (
            <article
              key={feature.number}
              className={`group relative overflow-hidden rounded-[24px] p-6 transition-all duration-300 hover:-translate-y-[3px] hover:border-[#895EF8] hover:shadow-[0_30px_76px_rgba(74,35,176,0.34)] ${
                'border border-[#D4C5FB]/70 bg-white/90 text-[#1A0F3C] shadow-[0_22px_58px_rgba(74,35,176,0.12)]'
              }`}
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div className="pointer-events-none absolute inset-x-4 -top-14 h-32 rounded-full bg-[#895EF8]/0 blur-2xl transition-all duration-500 group-hover:bg-[#895EF8]/38" />
              <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <div className="absolute -right-16 top-8 h-36 w-36 rounded-full bg-[#895EF8]/32 blur-3xl" />
                <div className="absolute -left-14 bottom-8 h-32 w-32 rounded-full bg-[#4A23B0]/24 blur-3xl" />
              </div>

              <div className="relative mb-7 flex items-center justify-between">
                <span className="text-[21px] font-bold leading-none text-[#895EF8]">
                  {feature.number}
                </span>

                <IconBubble>{feature.icon}</IconBubble>
              </div>

              <h3 className="relative text-[28px] font-bold leading-[1.05] tracking-[-0.015em]">
                {feature.title}
              </h3>

              <p
                className="relative mt-3 min-h-[52px] text-[16px] font-bold leading-[1.45] text-[#1F0A4E]"
              >
                {feature.tagline}
              </p>

              <div className="relative mt-6 grid gap-4">
                {feature.subs.map((sub) => (
                  <div key={sub.title} className="flex items-start gap-3">
                    <IconBubble>{sub.icon}</IconBubble>
                    <div>
                      <p className="text-[16px] font-bold leading-tight text-[#1A0F3C]">
                        {sub.title}
                      </p>
                      <p className="mt-1 text-[14px] font-normal leading-[1.38] text-[#6B7280]">
                        {sub.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="relative mt-7 flex items-center justify-between gap-2">
                <span
                  className="rounded-full border border-[#D4C5FB] bg-[#F5F1FE] px-3.5 py-2 text-[13px] font-bold leading-none text-[#895EF8]"
                >
                  {feature.footer}
                </span>

                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-bold leading-none ${
                    feature.statusClass ?? 'bg-[#F5F1FE] text-[#895EF8]'
                  }`}
                >
                  {feature.status === 'LIVE' && (
                    <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
                  )}
                  {feature.status}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
