import { Card, CardContent } from '@/components/ui/card'

const stats = [
  { valeur: '500+', label: 'Étudiants accompagnés' },
  { valeur: '120+', label: 'Psychologues partenaires' },
  { valeur: '98%', label: 'Taux de satisfaction' },
]

export function StatsAPropos() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((s) => (
          <Card
            key={s.label}
            className="bg-white/80 border border-white/70 rounded-2xl shadow-sm text-center"
          >
            <CardContent className="p-6 space-y-1">
              <p className="text-3xl font-extrabold text-[#b793e6]">{s.valeur}</p>
              <p className="text-sm text-[#b793e6]">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}