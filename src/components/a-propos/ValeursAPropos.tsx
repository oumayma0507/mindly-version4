'use client'

import { HandHeart, Lock, Scale, ShieldCheck } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'
import { BorderBeam } from '@/components/ui/border-beam'
import { AppBadge } from '@/components/shared/AppBadge'

export function ValeursAPropos() {
  const { lang } = useLanguage()
  const isFr = lang === 'fr'

  const valeurs = [
    {
      Icon: Lock,
      titre: isFr ? 'Confidentialite' : 'Confidentiality',
      description: isFr
        ? 'Toutes vos donnees personnelles, echanges et rapports restent strictement prives. Aucun partage avec des tiers, jamais.'
        : 'All your personal data, conversations, and reports remain strictly private. No third-party sharing, ever.',
      citation: isFr ? '"Votre vie privee est un droit fondamental."' : '"Your privacy is a fundamental right."',
      theme: { border: '#d9c8ff', top: '#b793e6', iconBg: '#efe7ff', quote: '#7b5be8' },
    },
    {
      Icon: ShieldCheck,
      titre: isFr ? 'Securite' : 'Security',
      description: isFr
        ? 'La plateforme est protegee par des protocoles avances : magic link, chiffrement E2E et authentification securisee.'
        : 'The platform is protected by advanced protocols: magic link, end-to-end encryption, and secure authentication.',
      citation: isFr ? '"Votre securite, notre priorite absolue."' : '"Your security, our absolute priority."',
      theme: { border: '#beddff', top: '#60a5fa', iconBg: '#e8f2ff', quote: '#3b82f6' },
    },
    {
      Icon: HandHeart,
      titre: isFr ? 'Bienveillance' : 'Care',
      description: isFr
        ? "Chaque fonctionnalite est pensee avec empathie et respect de l'etudiant, dans un cadre ouvert et sans jugement."
        : 'Every feature is designed with empathy and respect for students, in an open and non-judgmental space.',
      citation: isFr ? '"Lhumain avant tout, toujours."' : '"People first, always."',
      theme: { border: '#f8c8e1', top: '#ec4899', iconBg: '#ffe8f3', quote: '#ec4899' },
    },
    {
      Icon: Scale,
      titre: isFr ? 'Responsabilite' : 'Responsibility',
      description: isFr
        ? "Nous fournissons des informations fiables, validees par des professionnels certifies, dans un cadre serieux."
        : 'We provide reliable information validated by certified professionals within a rigorous support framework.',
      citation: isFr ? '"Un accompagnement serieux, des resultats concrets."' : '"Serious support, concrete outcomes."',
      theme: { border: '#bdeecf', top: '#34d399', iconBg: '#e6fff2', quote: '#149966' },
    },
  ]

  return (
    <section id="valeurs" className="mx-auto max-w-7xl px-6 pb-12">
      <div className="mb-8 text-center">
        <h2 className="mt-4 font-serif text-[36px] leading-[1.06] tracking-[-0.015em] text-[#3B2A5A] sm:text-[46px]">
          {isFr ? 'Une ethique forte au coeur' : 'A strong ethic at the heart'}{' '}
          <span className="bg-gradient-to-r from-[#895EF8] to-[#A987FF] bg-clip-text text-transparent">
            {isFr ? 'de Mindly' : 'of Mindly'}
          </span>
        </h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {valeurs.map((valeur) => (
          <article
            key={valeur.titre}
            className="relative flex flex-col overflow-hidden rounded-[20px] border bg-white px-4 pb-3 pt-5"
            style={{ borderColor: valeur.theme.border }}
          >
            <BorderBeam size={90} duration={5.5} delay={0.25} colorFrom={valeur.theme.top} colorTo={valeur.theme.quote} borderWidth={1.5} />
            <div className="absolute left-0 right-0 top-0 h-[3px]" style={{ background: valeur.theme.top }} />

            <div className="mb-4 flex items-center gap-3">
              <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ background: valeur.theme.iconBg }}>
                <valeur.Icon className="h-5 w-5 text-[#5b3fe6]" />
              </div>
              <h3 className="text-xl font-extrabold leading-tight text-[#25165f]">{valeur.titre}</h3>
            </div>

            <p className="text-[15px] leading-[1.85] text-[#536a88]">{valeur.description}</p>

            <p className="mt-4 border-l-2 pl-3 text-[15px] font-semibold italic leading-7" style={{ borderColor: valeur.theme.top, color: valeur.theme.quote }}>
              {valeur.citation}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
