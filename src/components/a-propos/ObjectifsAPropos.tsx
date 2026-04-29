'use client'

import { Building2, Target, UserRoundCheck } from 'lucide-react'
import { AppBadge } from '@/components/shared/AppBadge'
import { Card, CardContent } from '@/components/ui/card'
import { useLanguage } from '@/contexts/LanguageContext'

export function ObjectifsAPropos() {
  const { lang } = useLanguage()
  const isFr = lang === 'fr'

  const etapes = isFr
    ? [
        {
          annee: '2026',
          titre: 'Lancement',
          description: 'Integration de Mindly dans notre etablissement avec les premiers etudiants, psychologues et coachs.',
        },
        {
          annee: '2027',
          titre: 'Expansion regionale',
          description: 'Deploiement dans 5 universites tunisiennes partenaires et lancement du module nutrition et bien-etre.',
        },
        {
          annee: '2028',
          titre: 'Solution nationale',
          description: 'Mindly integre comme solution officielle de bien-etre dans toutes les universites tunisiennes.',
        },
      ]
    : [
        {
          annee: '2026',
          titre: 'Launch',
          description: 'Mindly integration in our institution with first students, psychologists, and coaches.',
        },
        {
          annee: '2027',
          titre: 'Regional expansion',
          description: 'Deployment to 5 partner Tunisian universities and launch of nutrition and wellness module.',
        },
        {
          annee: '2028',
          titre: 'National solution',
          description: 'Mindly integrated as an official student wellness solution across Tunisian universities.',
        },
      ]

  const objectifs = isFr
    ? [
        { Icon: Target, titre: '9000 etudiants accompagnes', description: "d'ici 2028" },
        { Icon: Building2, titre: 'Toutes les universites tunisiennes couvertes', description: 'Un deploiement progressif dans chaque campus partenaire.' },
        { Icon: UserRoundCheck, titre: '20 specialistes partenaires', description: 'Coachs, psychologues et nutritionnistes engages pour accompagner les etudiants.' },
      ]
    : [
        { Icon: Target, titre: '9000 supported students', description: 'by 2028' },
        { Icon: Building2, titre: 'All Tunisian universities covered', description: 'A gradual deployment in each partner campus.' },
        { Icon: UserRoundCheck, titre: '20 partner specialists', description: 'Coaches, psychologists, and nutritionists committed to student support.' },
      ]

  return (
    <section className="mx-auto max-w-7xl px-6 pb-16">
      <div className="space-y-6 rounded-[2rem] border border-[#b793e6] bg-gradient-to-br from-[#fbf5ff] via-white to-[#f4edff] p-8 shadow-[0_24px_80px_rgba(139,99,245,0.08)]">
        <AppBadge
          variant="outline"
          className="border-[#d9c7ff] bg-white text-[#334155] font-medium tracking-[0.14em]"
        >
          {isFr ? 'Vision 2028' : 'Vision 2028'}
        </AppBadge>
        <h2 className="text-3xl font-semibold text-[#3B2A5A] sm:text-4xl">
          {isFr ? 'Nos objectifs pour les universites tunisiennes' : 'Our goals for Tunisian universities'}
        </h2>
        <p className="text-base leading-8 text-[#a89fd4]">
          {isFr
            ? "Mindly ambitionne de devenir la solution de reference pour le bien-etre etudiant dans toutes les universites tunisiennes d'ici 2028, avec un focus sur la nutrition."
            : 'Mindly aims to become the reference student wellness solution across Tunisian universities by 2028, with a strong focus on nutrition.'}
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {etapes.map((etape, index) => (
          <Card
            key={etape.annee}
            className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/95 p-0 shadow-[0_24px_60px_rgba(139,99,245,0.08)] transition-all duration-300 hover:-translate-y-[3px] hover:shadow-[0_12px_28px_rgba(111,77,215,0.14)]"
          >
            <div className="absolute -left-8 top-10 h-24 w-24 rounded-full bg-[#b793e6]/10 blur-3xl" />
            <CardContent className="relative space-y-4 p-6">
              <div className="flex items-center gap-4">
                <AppBadge size="sm" className="border-[#d9c7ff] bg-[#f0ebff] text-[#7c5fcf] font-semibold text-[15px]">
                  {etape.annee}
                </AppBadge>
                <h3 className="text-xl font-semibold text-[#3B2A5A]">{etape.titre}</h3>
              </div>
              <p className="text-sm leading-7 text-[#a89fd4]">{etape.description}</p>
            </CardContent>
            {index < etapes.length - 1 ? (
              <div className="absolute right-0 top-1/2 h-px w-1/2 translate-y-[-50%] bg-gradient-to-r from-transparent via-[#b793e6]/40 to-transparent" />
            ) : null}
          </Card>
        ))}
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {objectifs.map((objectif) => (
          <Card
            key={objectif.titre}
            className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-gradient-to-br from-[#F8F5FF] via-[#faf2ff] to-[#f6edff] p-0 shadow-[0_20px_50px_rgba(139,99,245,0.08)]"
          >
            <div className="absolute -right-10 top-8 h-20 w-20 rounded-full bg-[#b793e6]/10 blur-3xl" />
            <CardContent className="relative space-y-4 p-6">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-[1.25rem] bg-[#b793e6]/10">
                <objectif.Icon className="h-6 w-6 text-[#6f4dd7]" />
              </div>
              <h3 className="text-lg font-semibold text-[#3B2A5A]">{objectif.titre}</h3>
              <p className="text-sm leading-7 text-black">{objectif.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
