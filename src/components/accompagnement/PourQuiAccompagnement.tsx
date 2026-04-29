import {
  Bot,
  CalendarCheck,
  CheckSquare,
  GraduationCap,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UsersRound,
} from 'lucide-react'

const actorCards = [
  {
    title: 'Étudiant·e',
    subtitle: 'Utilisateur central de la plateforme',
    badge: "L'ACTEUR PRINCIPAL",
    icon: GraduationCap,
    featured: true,
    description:
      'Accède à un espace complet de bien-être mental : entretiens IA, journal de rêves, coaching et suivi personnalisé — tout en un seul endroit sécurisé.',
    chips: [
      { label: '12 400+ utilisateurs', icon: UsersRound },
      { label: 'Actif', icon: Sparkles },
    ],
  },
  {
    title: 'Coach',
    subtitle: 'Suivi actif et bienveillant',
    badge: "L'ACCOMPAGNATEUR",
    icon: MessageSquare,
    description:
      "Suit les étudiants en difficulté, répond à leurs messages et propose des séances d'accompagnement personnalisées.",
    chips: [
      { label: 'Humain ou IA', icon: Bot },
      { label: 'Live', icon: Sparkles },
    ],
  },
  {
    title: 'Psychologue',
    subtitle: 'Intervention et suivi clinique',
    badge: "L'EXPERT CLINIQUE",
    icon: Stethoscope,
    description:
      'Reçoit les étudiants en état critique, gère les rendez-vous et accède aux analyses de personnalité partagées.',
    chips: [
      { label: 'Certifiés', icon: ShieldCheck },
      { label: 'Agréé', icon: ShieldCheck },
    ],
  },
]

const studentFeatures = [
  'Passer l’entretien Big Five',
  'Télécharger son analyse PDF',
  'Écrire et analyser ses rêves',
  'Voir la vidéo IA de son rêve',
  'Chatter avec un coach IA ou humain',
  'Prendre RDV chez un psychologue',
  'Suivre son évolution hebdomadaire',
]

export function PourQuiAccompagnement() {
  return (
    <section className="relative overflow-hidden bg-transparent px-6 py-20 sm:px-10 lg:px-14">
      <div className="relative z-10 mx-auto max-w-[1280px] font-[family-name:var(--font-zain)]">
        <div className="mb-14">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#CDBBFF] bg-white px-5 py-2 text-[13px] font-bold text-[#895EF8] shadow-[0_8px_22px_rgba(137,94,248,0.08)]">
            <span className="h-2 w-2 rounded-full bg-[#895EF8]" />
            Les acteurs de la plateforme
          </span>

          <h2 className="mt-5 text-[42px] font-bold leading-[1.05] tracking-[-0.03em] text-[#1F0A4E] sm:text-[54px] lg:text-[62px]">
            Qui utilise{' '}
            <span className="bg-gradient-to-r from-[#895EF8] to-[#A987FF] bg-clip-text text-transparent">
              Mindly
            </span>{' '}
            ?
          </h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.35fr_0.95fr_0.95fr]">
          {actorCards.map((actor) => {
            const Icon = actor.icon

            return (
              <article
                key={actor.title}
                className={
                  actor.featured
                    ? 'rounded-[26px] bg-gradient-to-br from-[#895EF8] to-[#5C2CCE] p-7 text-white shadow-[0_22px_48px_rgba(137,94,248,0.28)]'
                    : 'rounded-[26px] border border-[#E9E5F5] bg-white p-7 text-[#1F0A4E] shadow-[0_18px_42px_rgba(137,94,248,0.10)]'
                }
              >
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div
                    className={
                      actor.featured
                        ? 'flex h-12 w-12 items-center justify-center rounded-[14px] bg-white/16 text-white'
                        : 'flex h-12 w-12 items-center justify-center rounded-[14px] bg-[#EBDDFF] text-[#895EF8]'
                    }
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <span
                    className={
                      actor.featured
                        ? 'rounded-full bg-white/18 px-4 py-1.5 text-[12px] font-bold text-white'
                        : 'rounded-full bg-[#EBDDFF] px-4 py-1.5 text-[12px] font-bold text-[#895EF8]'
                    }
                  >
                    {actor.badge}
                  </span>
                </div>

                <h3 className={actor.featured ? 'text-[28px] font-bold' : 'text-[26px] font-bold'}>
                  {actor.title}
                </h3>
                <p
                  className={
                    actor.featured
                      ? 'mt-1 text-[15px] font-normal text-white/78'
                      : 'mt-1 text-[15px] font-normal text-[#8D82AA]'
                  }
                >
                  {actor.subtitle}
                </p>

                <p
                  className={
                    actor.featured
                      ? 'mt-5 text-[16px] font-bold leading-[1.75] text-white'
                      : 'mt-5 text-[16px] font-normal leading-[1.75] text-[#3B2A5A]'
                  }
                >
                  {actor.description}
                </p>

                <div className="mt-6 flex flex-wrap justify-between gap-3">
                  {actor.chips.map((chip) => {
                    const ChipIcon = chip.icon

                    return (
                      <span
                        key={chip.label}
                        className={
                          actor.featured
                            ? 'inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/14 px-4 py-2 text-[13px] font-bold text-white'
                            : 'inline-flex items-center gap-2 rounded-full border border-[#CDBBFF] bg-[#F3F0FF] px-4 py-2 text-[13px] font-bold text-[#895EF8]'
                        }
                      >
                        <ChipIcon className="h-3.5 w-3.5" />
                        {chip.label}
                      </span>
                    )
                  })}
                </div>
              </article>
            )
          })}
        </div>

        <article className="mt-14 rounded-[26px] border border-[#E9E5F5] bg-white p-7 shadow-[0_18px_42px_rgba(137,94,248,0.10)] sm:p-9">
          <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-[#EBDDFF] text-[#895EF8]">
                <CheckSquare className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-[28px] font-bold leading-none text-[#1F0A4E]">
                  Espace Étudiant·e
                </h3>
                <p className="mt-3 text-[15px] font-normal text-[#8D82AA]">
                  Tout ce que l'étudiant peut faire dans Mindly
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-2 rounded-full border border-[#CDBBFF] bg-[#F3F0FF] px-5 py-2 text-[13px] font-bold text-[#895EF8]">
              <CheckSquare className="h-3.5 w-3.5" />8 fonctionnalités
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {studentFeatures.map((feature, index) => (
              <div
                key={feature}
                className="flex min-h-[64px] items-center gap-3 rounded-[16px] border border-[#D8C8FF] bg-[#F3F0FF] px-4 text-[15px] font-bold leading-[1.35] text-[#1F0A4E]"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#895EF8] text-[15px] font-bold text-white">
                  {index + 1}
                </span>
                <span>{feature}</span>
              </div>
            ))}

            <div className="flex min-h-[64px] items-center gap-3 rounded-[16px] border border-[#D8C8FF] bg-[#F3F0FF] px-4 text-[15px] font-bold leading-[1.35] text-[#1F0A4E]">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#895EF8] text-[15px] font-bold text-white">
                8
              </span>
              <span>Recevoir un accompagnement personnalisé</span>
            </div>
          </div>
        </article>

        <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-[#A987FF]/18 blur-3xl" />
      </div>
    </section>
  )
}
