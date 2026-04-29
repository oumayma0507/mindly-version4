import { FileText, Moon, CalendarDays, TrendingUp } from 'lucide-react'

const stats = [
  {
    label: 'Mes rêves',
    value: '--',
    sub: 'enregistrés au total',
    icon: Moon,
    color: 'from-violet-500 to-purple-600',
    bg: 'bg-violet-50',
    textColor: 'text-violet-600',
  },
  {
    label: 'Mes analyses',
    value: '--',
    sub: 'Big Five générées',
    icon: FileText,
    color: 'from-fuchsia-500 to-pink-500',
    bg: 'bg-fuchsia-50',
    textColor: 'text-fuchsia-600',
  },
  {
    label: 'Rendez-vous',
    value: '--',
    sub: 'séances planifiées',
    icon: CalendarDays,
    color: 'from-indigo-500 to-blue-500',
    bg: 'bg-indigo-50',
    textColor: 'text-indigo-600',
  },
  {
    label: 'Progression',
    value: '--',
    sub: 'check-ins cette semaine',
    icon: TrendingUp,
    color: 'from-emerald-500 to-teal-500',
    bg: 'bg-emerald-50',
    textColor: 'text-emerald-600',
  },
]

export function StudentStatsCards() {
  return (
    <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => {
        const Icon = item.icon
        return (
          <div
            key={item.label}
            className="rounded-[24px] border border-white/60 bg-white/85 p-5 shadow-[0_8px_30px_rgba(148,163,184,0.12)]"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  {item.label}
                </p>
                <p className="mt-2 text-3xl font-extrabold text-slate-800">{item.value}</p>
                <p className="mt-1 text-xs text-slate-400">{item.sub}</p>
              </div>
              <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color} shadow-md`}>
                <Icon className="h-5 w-5 text-white" />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
