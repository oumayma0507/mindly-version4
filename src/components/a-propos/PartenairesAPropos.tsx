import Image from 'next/image'

const fondatrices = [
  {
    initials: 'OB',
    nom: 'Oumaima Bouzayen',
    role: 'Étudiante en informatique - terminale',
    bio: "Co-proposante de l'idée initiale de Mindly. Oumaima a une expérience en génie logiciel, en IA et en automatisation, qu'elle met au service d'une solution utile et accessible pour les étudiants.",
    photo: '/fondatrices/oumaima.jpg',
  },
  {
    initials: 'AM',
    nom: 'Asma Mbarki',
    role: 'Étudiante en informatique - terminale',
    bio: "Co-proposante de l'idée initiale de Mindly. Asma contribue à la conception technique du projet avec une expérience en génie logiciel, en intelligence artificielle et en automatisation.",
    photo: '/fondatrices/asma.jpg',
  },
]

export function PartenairesAPropos() {
  return (
    <section className="relative overflow-hidden bg-[#f9f5ff] py-16">
      <div className="absolute inset-x-0 top-0 h-48 bg-[radial-gradient(circle_at_top_left,_rgba(208,110,247,0.15),_transparent_40%)]" />
      <div className="relative mx-auto max-w-5xl px-6">
        <div className="mb-10 text-center">
          <p className="text-sm uppercase tracking-[0.32em] text-[#b793e6]">Les fondatrices du projet</p>
          <h2 className="mt-4 text-3xl font-bold text-[#3B2A5A] sm:text-4xl">
            Deux étudiantes à l&apos;origine de{' '}
            <span className="bg-gradient-to-r from-[#895EF8] to-[#A987FF] bg-clip-text text-transparent">
              Mindly
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[#b793e6]">
            Une histoire de mission, de technologie et d&apos;accompagnement étudiant.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {fondatrices.map((f) => (
            <div
              key={f.initials}
              className="relative overflow-hidden rounded-[2rem] bg-white/95 p-6 shadow-[0_35px_80px_rgba(139,99,245,0.08)]"
            >
              <div className="absolute right-6 top-6 h-20 w-20 rounded-full bg-[#b793e6]/10" />
              <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="relative h-28 w-28 overflow-hidden rounded-[1.75rem] border border-[#b793e6]/15 bg-[#f4efff]">
                  <Image
                    src={f.photo}
                    alt={`Photo de ${f.nom}`}
                    width={112}
                    height={112}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-base font-semibold text-[#b793e6]">{f.nom}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#b793e6]">{f.role}</p>
                </div>
              </div>
              <p className="mt-5 text-sm leading-7 text-[#b793e6]">{f.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
