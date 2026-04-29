import { MessageSquareText, Mic, PencilLine, ArrowRight } from 'lucide-react'

export default function SchemaEntretien() {
  return (
    <section className="w-full">
      <div className="rounded-[28px] border border-[#E9E5F5] bg-white p-6 shadow-[0_18px_40px_rgba(137,94,248,0.08)] sm:p-8">
        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#DCCEFF] bg-[#F8F5FF] px-4 py-2 text-[13px] font-semibold text-[#895EF8]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#895EF8]" />
          Entretien intelligent
        </div>

        {/* Titre */}
        <div className="mb-8">
          <h3 className="font-[var(--font-poppins)] text-[24px] font-bold text-[#1F0A4E] sm:text-[28px]">
            Comment fonctionne l’entretien ?
          </h3>
          <p className="mt-2 max-w-[720px] font-[var(--font-inter)] text-[15px] leading-7 text-[#6B7280]">
            L’étudiant peut passer son entretien de deux façons : par écrit ou par
            vocal. Ensuite, il peut revoir et modifier le contenu si nécessaire.
          </p>
        </div>

        {/* Schema */}
        <div className="flex flex-col items-center gap-6">
          {/* Bloc principal */}
          <div className="flex min-h-[94px] w-full max-w-[320px] flex-col items-center justify-center rounded-[24px] border border-[#DCCEFF] bg-gradient-to-r from-[#895EF8] to-[#A987FF] px-6 py-5 text-center shadow-[0_16px_35px_rgba(137,94,248,0.18)]">
            <h4 className="font-[var(--font-poppins)] text-[20px] font-bold text-white">
              Démarrer l’entretien
            </h4>
            <p className="mt-1 text-[13px] font-medium text-white/85">
              Choisissez le mode qui vous convient
            </p>
          </div>

          {/* Flèches vers les 2 modes */}
          <div className="hidden items-center justify-center gap-8 md:flex">
            <div className="h-[2px] w-20 bg-[#DCCEFF]" />
            <ArrowRight className="h-5 w-5 text-[#895EF8]" />
            <div className="h-[2px] w-20 bg-[#DCCEFF]" />
          </div>

          {/* Deux blocs */}
          <div className="grid w-full max-w-[900px] gap-5 md:grid-cols-2">
            {/* Ecrit */}
            <div className="rounded-[24px] border border-[#E9E5F5] bg-[#FBF9FF] p-6 shadow-[0_14px_30px_rgba(137,94,248,0.05)]">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[14px] bg-[#F3F0FF] text-[#895EF8]">
                <MessageSquareText className="h-6 w-6" />
              </div>

              <h4 className="font-[var(--font-poppins)] text-[20px] font-bold text-[#1F0A4E]">
                Entretien écrit
              </h4>

              <p className="mt-3 font-[var(--font-inter)] text-[14px] leading-7 text-[#6B7280]">
                L’étudiant peut répondre aux questions directement par texte,
                étape par étape, dans un espace simple et guidé.
              </p>
            </div>

            {/* Vocal */}
            <div className="rounded-[24px] border border-[#E9E5F5] bg-[#FBF9FF] p-6 shadow-[0_14px_30px_rgba(137,94,248,0.05)]">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[14px] bg-[#F3F0FF] text-[#895EF8]">
                <Mic className="h-6 w-6" />
              </div>

              <h4 className="font-[var(--font-poppins)] text-[20px] font-bold text-[#1F0A4E]">
                Entretien vocal
              </h4>

              <p className="mt-3 font-[var(--font-inter)] text-[14px] leading-7 text-[#6B7280]">
                L’étudiant peut aussi parler à voix haute. La réponse vocale est
                ensuite transcrite pour faciliter l’analyse.
              </p>
            </div>
          </div>

          {/* Flèche vers modification */}
          <div className="flex flex-col items-center gap-3 pt-2">
            <div className="h-10 w-[2px] bg-[#DCCEFF]" />
            <ArrowRight className="h-5 w-5 rotate-90 text-[#895EF8]" />
          </div>

          {/* Bloc modification */}
          <div className="w-full max-w-[420px] rounded-[24px] border border-[#DCCEFF] bg-white p-6 text-center shadow-[0_16px_35px_rgba(137,94,248,0.08)]">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-[14px] bg-[#F3F0FF] text-[#895EF8]">
              <PencilLine className="h-6 w-6" />
            </div>

            <h4 className="font-[var(--font-poppins)] text-[20px] font-bold text-[#1F0A4E]">
              Modification du contenu
            </h4>

            <p className="mt-3 font-[var(--font-inter)] text-[14px] leading-7 text-[#6B7280]">
              Après la saisie, l’étudiant peut relire, corriger ou modifier le
              contenu de ses réponses avant validation finale.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}