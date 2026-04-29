const etapes = [
  {
    annee: "DEC 25",
    titre: "Naissance de l'id\u00E9e",
    desc:
      "En decembre 2025, face aux difficultes d'accompagnement des etudiants, l'idee de Mindly nait : creer une plateforme qui connecte etudiants, psychologues et coachs grace a l'IA.",
  },
  {
    annee: "FEV 26",
    titre: "D\u00E9veloppement et tests",
    desc:
      "Le developpement et les tests commencent en fevrier 2026 avec les premiers prototypes, des etudiants volontaires et des psychologues partenaires.",
  },
  {
    annee: "JUIN 26",
    titre: "Lancement officiel",
    desc: "Mindly est officiellement lance la premiere semaine de juin 2026 avec ses 4 espaces dedies et son moteur d'IA integre.",
  },
]

export function HistoireAPropos() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-10 space-y-8">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold text-[#3B2A5A] sm:text-4xl">
          {"Notre histoire"}
        </h2>
        <p className="text-sm leading-7 text-[#b793e6]">
          {"Trois etapes qui expliquent d\u2019ou vient Mindly et ou nous allons."}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {etapes.map((e) => (
          <article
            key={`${e.annee}-${e.titre}`}
            className="rounded-2xl border border-[#b793e6]/15 bg-white/85 p-5 shadow-sm"
          >
            <span className="inline-flex rounded-full bg-gradient-to-r from-[#faf7fd] to-[#ede0f8] px-3 py-1 text-xs font-bold text-white">
              {e.annee}
            </span>
            <p className="mt-4 text-lg font-semibold text-[#b793e6]">{e.titre}</p>
            <p className="mt-2 text-sm leading-7 text-[#b793e6]">{e.desc}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
