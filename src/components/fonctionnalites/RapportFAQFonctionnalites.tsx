'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Activity,
  ClipboardList,
  Globe2,
  Heart,
  HelpCircle,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  Sun,
} from 'lucide-react'

const ease = [0.22, 1, 0.36, 1] as const

const bigFiveScores = [
  {
    label: 'Ouverture',
    level: 'Très élevé',
    value: 82,
    description: 'Curiosité intellectuelle, créativité et goût pour la nouveauté.',
    Icon: Globe2,
  },
  {
    label: 'Conscience',
    level: 'Élevé',
    value: 74,
    description: "Organisation, discipline et fiabilité dans l'action.",
    Icon: ClipboardList,
  },
  {
    label: 'Extraversion',
    level: 'Modéré',
    value: 61,
    description: 'Sociabilité, énergie et aisance dans les interactions.',
    Icon: Sun,
  },
  {
    label: 'Agréabilité',
    level: 'Élevé',
    value: 78,
    description: 'Altruisme, coopération et confiance envers autrui.',
    Icon: Heart,
  },
  {
    label: 'Neurotisme',
    level: 'Stable',
    value: 43,
    description: 'Tendance à ressentir des émotions négatives et du stress.',
    Icon: Activity,
  },
]

const faqItems = [
  {
    question: "Comment se déroule l'entretien intelligent ?",
    answer:
      "L'étudiant répond à des questions guidées, soit par écrit soit par vocal. Les réponses permettent de mieux comprendre son profil, ses besoins et son état émotionnel.",
  },
  {
    question: "À quoi sert l'analyse Big Five ?",
    answer:
      "Elle permet d'obtenir un aperçu de la personnalité de l'étudiant à travers cinq dimensions : ouverture, conscience, extraversion, agréabilité et neurotisme.",
  },
  {
    question: "Comment fonctionne l'analyse des rêves ?",
    answer:
      "L'étudiant écrit son rêve, puis l'IA l'analyse pour identifier les émotions dominantes, les signes de stress et proposer une interprétation personnalisée.",
  },
  {
    question: 'Est-ce que les données sont confidentielles ?',
    answer:
      "Oui. Les entretiens, rêves et résultats sont traités dans un espace sécurisé afin de préserver la confidentialité de l'étudiant.",
  },
  {
    question: 'Quand intervient un coach ou un psychologue ?',
    answer:
      "Le coach accompagne l'étudiant dans son suivi quotidien, tandis que le psychologue peut intervenir lorsqu'un état critique ou un besoin clinique est détecté.",
  },
]

export default function RapportFAQFonctionnalites() {
  const [openIndex, setOpenIndex] = useState(0)
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, amount: 0.25 })

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F3F0FF] px-6 pb-20 pt-0 sm:px-10 lg:px-14"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_14%_18%,rgba(137,94,248,0.12),transparent_30%),radial-gradient(circle_at_84%_20%,rgba(169,135,255,0.15),transparent_34%),radial-gradient(circle_at_46%_90%,rgba(137,94,248,0.08),transparent_32%)]" />

      <div className="relative z-10 mx-auto grid max-w-[1280px] items-start gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(360px,0.75fr)] lg:gap-10">
        <motion.article
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
          transition={{ duration: 0.6, ease }}
          className="relative overflow-hidden rounded-[28px] border border-[#DCCEFF] bg-white p-6 shadow-[0_22px_56px_rgba(137,94,248,0.12)] sm:p-8"
        >
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <span className="inline-flex rounded-full border border-[#DCCEFF] bg-white px-5 py-2 font-[var(--font-inter)] text-[12px] font-bold uppercase tracking-[0.14em] text-[#895EF8] shadow-[0_8px_20px_rgba(137,94,248,0.08)]">
              Exemple de rapport
            </span>

            <span className="inline-flex items-center gap-2 rounded-full border border-[#DCCEFF] bg-[#FBF9FF] px-4 py-2 font-[var(--font-inter)] text-[13px] font-bold text-[#895EF8]">
              <ShieldCheck className="h-4 w-4" />
              Profil Big Five
            </span>
          </div>

          <div className="grid gap-4">
            {bigFiveScores.map(({ label, level, value, description, Icon }, index) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 18 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                transition={{ duration: 0.5, ease, delay: 0.16 + index * 0.08 }}
                className="rounded-[22px] border border-[#E9E5F5] bg-[#FBF9FF] p-5 shadow-[0_10px_26px_rgba(137,94,248,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(137,94,248,0.12)]"
              >
                <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-start">
                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-[#F3F0FF] text-[#895EF8]">
                      <Icon className="h-5 w-5" />
                    </div>

                    <div>
                      <h3 className="font-[var(--font-poppins)] text-[21px] font-bold leading-none text-[#1F0A4E]">
                        {label}
                      </h3>
                      <p className="mt-2 font-[var(--font-inter)] text-[14.5px] font-normal leading-[1.6] text-[#8B7AC8]">
                        {description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 md:justify-end">
                    <span className="rounded-full border border-[#DCCEFF] bg-white px-3.5 py-1.5 font-[var(--font-inter)] text-[12px] font-bold text-[#895EF8]">
                      {level}
                    </span>
                    <span className="min-w-[58px] text-right font-[var(--font-poppins)] text-[30px] font-bold leading-none text-[#895EF8]">
                      {value}%
                    </span>
                  </div>
                </div>

                <div className="mt-4 h-3 overflow-hidden rounded-full bg-[#EFE7FF]">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-[#895EF8] to-[#A987FF]"
                    initial={{ width: '0%' }}
                    animate={inView ? { width: `${value}%` } : { width: '0%' }}
                    transition={{ duration: 0.9, ease, delay: 0.28 + index * 0.08 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.article>

        <motion.article
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
          transition={{ duration: 0.65, ease }}
          className="rounded-[28px] border border-[#E9E5F5] bg-white p-6 shadow-[0_22px_56px_rgba(137,94,248,0.10)] sm:p-8"
        >
          <div className="mb-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#DCCEFF] bg-[#FBF9FF] px-4 py-2 font-[var(--font-inter)] text-[12px] font-bold uppercase tracking-[0.14em] text-[#895EF8]">
              <HelpCircle className="h-4 w-4" />
              FAQ
            </span>

            <h2 className="mt-5 font-[var(--font-poppins)] text-[32px] font-bold leading-[1.08] tracking-[-0.025em] text-[#1F0A4E] sm:text-[38px]">
              Questions sur les fonctionnalités
            </h2>

            <p className="mt-3 font-[var(--font-inter)] text-[15px] font-normal leading-[1.7] text-[#6B7280]">
              Comprendre comment Mindly accompagne les étudiants.
            </p>
          </div>

          <div className="grid gap-3">
            {faqItems.map((item, index) => {
              const isOpen = openIndex === index

              return (
                <motion.div
                  key={item.question}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                  transition={{ duration: 0.45, ease, delay: 0.18 + index * 0.08 }}
                  className={`group rounded-[18px] border transition-all duration-250 hover:-translate-y-[3px] hover:border-[#DCCEFF] hover:bg-white hover:shadow-[0_14px_32px_rgba(137,94,248,0.10)] ${
                    isOpen
                      ? 'border-[#DCCEFF] bg-white shadow-[0_16px_36px_rgba(137,94,248,0.10)]'
                      : 'border-[#E9E5F5] bg-[#FBF9FF]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-[var(--font-poppins)] text-[16px] font-bold leading-[1.35] text-[#1F0A4E]">
                      {item.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0, scale: isOpen ? 1.08 : 1 }}
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.25, ease }}
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#895EF8] transition-colors duration-250 group-hover:scale-[1.08] ${
                        isOpen ? 'bg-[#F3F0FF]' : 'bg-[#F3F0FF]'
                      }`}
                    >
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </motion.span>
                  </button>

                  <motion.div
                    initial={false}
                    animate={
                      isOpen
                        ? { height: 'auto', opacity: 1, y: 0, scale: 1 }
                        : { height: 0, opacity: 0, y: -6, scale: 0.98 }
                    }
                    transition={{ duration: 0.32, ease }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-[#E9E5F5] px-5 py-4">
                      <p className="font-[var(--font-inter)] text-[14.5px] font-normal leading-[1.75] text-[#6B7280]">
                        {item.answer}
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              )
            })}
          </div>

          <div className="mt-6 rounded-[20px] border border-[#DCCEFF] bg-[#F3F0FF] p-4 transition-all duration-250 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(137,94,248,0.12)]">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] bg-white text-[#895EF8] transition-transform duration-250 hover:scale-[1.08]">
                <MessageCircle className="h-5 w-5" />
              </div>
              <p className="font-[var(--font-inter)] text-[14px] font-normal leading-[1.6] text-[#8B7AC8]">
                Chaque fonctionnalité a été pensée pour aider l&apos;étudiant à mieux comprendre son
                état émotionnel et demander de l&apos;aide au bon moment.
              </p>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  )
}
