'use client'

import Image from 'next/image'
import { Sparkles } from 'lucide-react'
import { AppBadge } from '@/components/shared/AppBadge'
import { Card, CardContent } from '@/components/ui/card'
import { MagicCard } from '@/components/ui/magic-card'
import { useLanguage } from '@/contexts/LanguageContext'

const fondatrices = [
  {
    nom: 'Oumaima Bouzayen',
    roleFr: 'Etudiante en informatique',
    roleEn: 'Computer science student',
    descriptionFr: "Co-developpeuse de la solution et proposante de l'idee Mindly.",
    descriptionEn: 'Co-developer of the solution and co-creator of the Mindly concept.',
    specialiteFr: 'AI et dev web',
    specialiteEn: 'AI and web development',
    photo: '/fondatrices/oumaima.jpg',
  },
  {
    nom: 'Asma Mbarki',
    roleFr: 'Etudiante en informatique',
    roleEn: 'Computer science student',
    descriptionFr: "Co-developpeuse de la solution et proposante de l'idee Mindly.",
    descriptionEn: 'Co-developer of the solution and co-creator of the Mindly concept.',
    specialiteFr: 'AI et dev web',
    specialiteEn: 'AI and web development',
    photo: '/fondatrices/asma.jpg',
  },
]

const specialistes = [
 {
  nom: 'Sana Belhadj',
  titreFr: 'Coach en accompagnement educatif',
  titreEn: 'Educational support coach',
  descriptionFr: "Accompagne les etudiants dans l'organisation de leurs etudes, la gestion du stress et l'amelioration de leur parcours academique.",
  descriptionEn: 'Supports students in organizing their studies, managing stress, and improving their academic journey.',
  note: '4.9',
  specialitesFr: ['Organisation', 'Stress', 'Parcours scolaire'],
  specialitesEn: ['Organization', 'Stress', 'Academic path'],
  photo: '/specialistes/sana.png',
},
{
  nom: 'Mehdi Chaabane',
  titreFr: 'Coach en developpement personnel',
  titreEn: 'Personal development coach',
  descriptionFr: "Soutient les etudiants dans leur motivation, leur confiance en soi et leurs choix d'orientation.",
  descriptionEn: 'Supports students with motivation, self-confidence, and orientation choices.',
  note: '4.8',
  specialitesFr: ['Motivation', 'Confiance', 'Orientation'],
  specialitesEn: ['Motivation', 'Confidence', 'Orientation'],
  photo: '/specialistes/mehdi.png',
},
{
  nom: 'Rim Trabelsi',
  titreFr: 'Coach en reussite academique',
  titreEn: 'Academic success coach',
  descriptionFr: "Aide a ameliorer la productivite, la gestion du temps et les methodes d'apprentissage.",
  descriptionEn: 'Helps improve productivity, time management, and learning methods.',
  note: '5',
  specialitesFr: ['Productivite', 'Methodes', 'Gestion du temps'],
  specialitesEn: ['Productivity', 'Methods', 'Time management'],
  photo: '/specialistes/rim.png',
},
  {
    nom: 'Yassine Ferchichi',
    titreFr: 'Coach en gestion emotionnelle',
    titreEn: 'Emotional regulation coach',
    descriptionFr:
      'Accompagne les etudiants dans la regulation des emotions, la communication relationnelle et la prevention des situations de surcharge emotionnelle.',
    descriptionEn:
      'Supports students in emotional regulation, interpersonal communication, and prevention of emotional overload situations.',
    note: '4.9',
    specialitesFr: ['Emotions', 'Communication', 'Surcharge'],
    specialitesEn: ['Emotions', 'Communication', 'Overload'],
    photo: '/specialistes/yassine.png',
  },
  {
    nom: 'Nour Ben Salah',
    titreFr: 'Coach en communication bienveillante',
    titreEn: 'Compassionate communication coach',
    descriptionFr:
      'Guide les etudiants dans la prise de parole, la communication non violente et la gestion des conflits en contexte universitaire.',
    descriptionEn:
      'Guides students in public speaking, non-violent communication, and conflict management in university settings.',
    note: '4.7',
    specialitesFr: ['CNV', 'Prise de parole', 'Conflits'],
    specialitesEn: ['NVC', 'Public speaking', 'Conflicts'],
    photo: '/specialistes/nour.png',
  },
  {
    nom: 'Dr. Amira Nasri',
    titreFr: 'Psychologue clinicienne universitaire',
    titreEn: 'University clinical psychologist',
    descriptionFr:
      'Assure un accompagnement psychologique professionnel pour les troubles anxieux, le mal-etre etudiant et les situations de vulnerabilite.',
    descriptionEn:
      'Provides professional psychological support for anxiety disorders, student distress, and vulnerability situations.',
    note: '5',
    specialitesFr: ['Anxiete', 'Psychologie', 'Bien-etre'],
    specialitesEn: ['Anxiety', 'Psychology', 'Well-being'],
    photo: '/specialistes/amira.png',
  },
]

export function EquipeAPropos() {
  const { t, lang } = useLanguage()
  const eq = t.equipe
  const familyBadgeClass = 'text-sm tracking-[0.18em] border-[#d9c7ff] bg-white text-[#6f3ee6] font-semibold'

  return (
    <section id="equipe" className="mx-auto max-w-7xl space-y-16 px-6 py-16">
      {/* Fondatrices */}
      <div className="space-y-6">
        <div className="text-center">
          <div className="flex justify-start">
            <AppBadge variant="outline" casing="upper" className={familyBadgeClass}>
              {lang === 'fr' ? "A l'origine de l'idee" : 'Behind the idea'}
            </AppBadge>
          </div>
          <h2 className="mt-3 font-serif text-[36px] leading-[1.06] tracking-[-0.015em] text-[#3B2A5A] sm:text-[44px]">
            {lang === 'fr' ? (
              <>
                Les fondatrices{' '}
                <span className="text-[#3B2A5A]">du projet</span>
              </>
            ) : (
              <>
                Project{' '}
                <span className="text-[#3B2A5A]">founders</span>
              </>
            )}
          </h2>
        </div>
        <div className="grid items-stretch gap-6 lg:grid-cols-2">
          {fondatrices.map((fondatrice) => (
            <MagicCard
              key={fondatrice.nom}
              className="h-full rounded-[1.4rem]"
              gradientSize={220}
              gradientFrom="#b793e6"
              gradientTo="#d946ef"
            >
              <Card className="relative h-full overflow-hidden rounded-[inherit] border-0 bg-white p-5 shadow-[0_10px_28px_rgba(111,77,215,0.08)]">
                <span className="pointer-events-none absolute -left-6 top-[-14px] h-20 w-20 rounded-full bg-[#f5efff]" />
                <span className="pointer-events-none absolute -right-8 bottom-3 h-32 w-32 rounded-full bg-[#f6f1ff]" />
                <CardContent className="relative p-0">
                  <div className="grid gap-3 sm:grid-cols-[1fr_90px] sm:items-start">
                    <div className="space-y-2.5">
                      <AppBadge
                        variant="outline"
                        size="sm"
                        casing="upper"
                        icon={<Sparkles className="h-3 w-3" />}
                        radius="pill"
                        className={`w-fit ${familyBadgeClass}`}
                      >
                        {lang === 'fr' ? 'Fondatrice' : 'Founder'}
                      </AppBadge>
                      <div className="space-y-1">
                        <p className="text-[22px] font-bold leading-tight text-[#111827]">{fondatrice.nom}</p>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8b6be0]">
                          {lang === 'fr' ? fondatrice.roleFr : fondatrice.roleEn}
                        </p>
                      </div>
                      <div className="h-[2px] w-7 rounded-full bg-[#d8c5fb]" />
                      <p className="text-[13px] leading-6 text-[#111827]">
                        {lang === 'fr' ? fondatrice.descriptionFr : fondatrice.descriptionEn}
                      </p>
                      <p className="flex items-center gap-2 text-[13px] text-[#111827]">
                        <span className="h-2 w-2 rounded-full bg-[#d091ef]" />
                        <span>
                          <span className="font-semibold">{lang === 'fr' ? 'Specialite' : 'Specialty'} :</span>{' '}
                          {lang === 'fr' ? fondatrice.specialiteFr : fondatrice.specialiteEn}
                        </span>
                      </p>
                      <AppBadge variant="outline" size="sm" casing="upper" className={`w-fit ${familyBadgeClass}`}>
                        IA · Web
                      </AppBadge>
                    </div>
                    <div className="relative h-28 w-full max-w-[90px] justify-self-end overflow-hidden rounded-[1rem] border-2 border-white bg-[#eee7fb] shadow-[0_6px_18px_rgba(111,77,215,0.18)]">
                      <Image src={fondatrice.photo} alt={fondatrice.nom} fill className="object-cover object-top" sizes="(max-width: 640px) 80px, 90px" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </MagicCard>
          ))}
        </div>
      </div>

      {/* Encadrante */}
      <div className="space-y-6">
        <div className="text-center">
          <div className="flex justify-start">
            <AppBadge variant="outline" casing="upper" className={familyBadgeClass}>
              {lang === 'fr' ? 'Encadrement academique' : 'Academic supervision'}
            </AppBadge>
          </div>
          <h2 className="mt-3 font-serif text-[36px] leading-[1.06] tracking-[-0.015em] text-[#3B2A5A] sm:text-[44px]">
            {lang === 'fr' ? (
              <>
                Encadrante{' '}
                <span className="text-[#3B2A5A]">académique</span>
              </>
            ) : (
              <>
                Academic{' '}
                <span className="text-[#3B2A5A]">supervisor</span>
              </>
            )}
          </h2>
        </div>
        <div className="mx-auto max-w-3xl">
          <MagicCard className="rounded-xl" gradientSize={280} gradientFrom="#b793e6" gradientTo="#d946ef">
            <Card className="rounded-xl border-0 bg-white p-6 shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
              <CardContent className="space-y-4 p-0">
                <AppBadge variant="outline" size="sm" casing="upper" className={familyBadgeClass}>
                  {lang === 'fr' ? 'Encadrante' : 'Supervisor'}
                </AppBadge>
                <div className="space-y-2">
                  <p className="text-xl font-semibold text-black">Lobna Hlaoua</p>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8b6be0]">
                    {lang === 'fr' ? 'Maitre de conferences' : 'Associate professor'}
                  </p>
                </div>
                <p className="text-sm leading-7 text-black">
                  {lang === 'fr'
                    ? 'Encadrante du projet Mindly - accompagnement methodologique et validation scientifique de la solution.'
                    : 'Mindly project supervisor — methodological guidance and scientific validation of the solution.'}
                </p>
              </CardContent>
            </Card>
          </MagicCard>
        </div>
      </div>

      {/* Spécialistes */}
      <div className="space-y-6">
        <div className="text-left">
          <div className="flex justify-start">
            <AppBadge variant="outline" casing="upper" className={familyBadgeClass}>
              {eq.specialistesBadge}
            </AppBadge>
          </div>
          <h2 className="mt-3 font-serif text-[36px] leading-[1.06] tracking-[-0.015em] text-[#3B2A5A] sm:text-[44px]">
            {lang === 'fr' ? (
              <>
                Notre équipe{' '}
                <span className="text-[#3B2A5A]">de spécialistes</span>
              </>
            ) : (
              <>
                Our team{' '}
                <span className="text-[#3B2A5A]">of specialists</span>
              </>
            )}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-black sm:text-base">
            {eq.specialistesDesc}
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {specialistes.map((specialiste) => (
            <Card
              key={specialiste.nom}
              className="group relative overflow-hidden rounded-xl border border-[#e5e7eb] bg-white p-3.5 shadow-[0_8px_22px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-[3px] hover:border-[#c4a8ed] hover:shadow-[0_12px_28px_rgba(111,77,215,0.14)]"
            >
              <CardContent className="relative flex flex-col p-0">
                <div className="flex items-start justify-between gap-3">
                  <AppBadge size="sm" className={familyBadgeClass}>
                    {lang === 'fr' ? specialiste.titreFr : specialiste.titreEn}
                  </AppBadge>
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-[#e5e7eb] bg-[#f0ebff]">
                    <span className="absolute inset-0 flex items-center justify-center text-[11px] font-semibold text-[#7c5fcf]">
                      {specialiste.nom.split(' ').map((w: string) => w[0]).join('').slice(0, 2)}
                    </span>
                    {specialiste.photo ? (
                      <Image src={specialiste.photo} alt={specialiste.nom} fill className="object-cover object-center" sizes="48px" />
                    ) : null}
                  </div>
                </div>
                <p className="mt-3 text-[14px] font-semibold leading-tight text-[#5b3ec8]">{specialiste.nom}</p>
                <div className="mt-1.5 flex items-center gap-2">
                  <span className="text-[13px] tracking-[0.22em] text-[#f59e0b]">★★★★★</span>
                  <span className="text-[13px] font-semibold text-[#6f4dd7]">{specialiste.note}</span>
                </div>
                <p className="mt-2 text-[12.5px] leading-6 text-[#a89fd4]">
                  {lang === 'fr' ? specialiste.descriptionFr : specialiste.descriptionEn}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {(lang === 'fr' ? specialiste.specialitesFr : specialiste.specialitesEn).map((specialite) => (
                    <AppBadge
                      key={`${specialiste.nom}-${specialite}`}
                      size="xs"
                      className="border-[#d9c7ff] bg-[#f8f5ff] text-[#6f3ee6] font-medium tracking-[0.06em]"
                    >
                      {specialite}
                    </AppBadge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
