import { Building2, Salad, Smartphone } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'

const objectifs = [
  { Icon: Building2, text: 'Une solution pour tous les etudiants tunisiens, dans toutes les branches' },
  { Icon: Salad, text: "Integration de nutritionnistes et d'un suivi lie a la nutrition" },
  { Icon: Smartphone, text: "Developpement d'une application mobile pour faciliter l'usage cote etudiant" },
]

export function VisionAPropos() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-10">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <Card className="rounded-[2rem] border border-[#b793e6]/10 bg-white/95 p-10 shadow-[0_30px_70px_rgba(139,99,245,0.06)]">
          <CardContent className="space-y-8 p-0">
            <div className="flex justify-center">
              <Badge
                variant="outline"
                className="rounded-full px-4 py-1.5 text-[11px] font-medium tracking-widest uppercase text-[#b793e6] border-[#b793e6]/30 bg-white/80"
              >
                {'Notre vision 2030'}
              </Badge>
            </div>
            <div className="space-y-5 text-center">
              <h2 className="text-3xl font-bold text-[#3B2A5A] sm:text-4xl">
                {'Là où '}
                <span className="bg-gradient-to-r from-[#895EF8] to-[#A987FF] bg-clip-text text-transparent">
                  Mindly
                </span>
                {' veut aller'}
              </h2>
              <p className="mx-auto max-w-3xl text-sm leading-7 text-[#b793e6]">
                {
                  "Mindly veut aller tres loin: devenir une solution complete d'accompagnement pour tous les etudiants tunisiens, dans toutes les branches. Notre vision inclut l'ouverture vers la nutrition avec des nutritionnistes et un suivi dedie, ainsi que le developpement d'une application mobile pour rendre l'experience plus simple, pratique et accessible au quotidien."
                }
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          {objectifs.map((o) => (
            <div
              key={o.text}
              className="rounded-[1.75rem] border border-[#b793e6]/10 bg-[#f8f3ff] p-6 shadow-[0_20px_40px_rgba(139,99,245,0.06)]"
            >
              <div className="flex items-start gap-4">
                <div className="mt-1 rounded-2xl bg-white/90 p-2.5">
                  <o.Icon className="h-5 w-5 text-[#6f4dd7]" />
                </div>
                <p className="text-sm font-semibold leading-7 text-[#b793e6]">{o.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
