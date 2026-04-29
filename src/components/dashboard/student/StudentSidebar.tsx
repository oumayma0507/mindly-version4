'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  CalendarDays,
  ClipboardList,
  FileText,
  Home,
  MessageSquareText,
  Moon,
  User,
} from 'lucide-react'
import { LogoutButton } from '@/components/dashboard/student/Logout'

const navItems = [
  { title: 'Dashboard', href: '/dashboard/student', icon: Home, exact: true },
  { title: 'Mes rêves', href: '/dashboard/student/dreams', icon: Moon },
  { title: 'Mes analyses', href: '/dashboard/student/analyses', icon: FileText },
  { title: 'Rendez-vous', href: '/dashboard/student/rendez_vous', icon: CalendarDays },
  { title: 'Suivi quotidien', href: '/dashboard/student/checkin', icon: ClipboardList },
  { title: 'Entretien IA', href: '/dashboard/student/interview', icon: MessageSquareText },
  { title: 'Mon profil', href: '/dashboard/student/profile', icon: User },
]

export function StudentSidebar() {
  const pathname = usePathname()

  const isActive = (item: (typeof navItems)[number]) =>
    item.exact ? pathname === item.href : pathname.startsWith(item.href)

  return (
    <aside className="hidden min-h-full w-[72px] flex-col items-center rounded-[32px] bg-gradient-to-b from-[#7c83fd] via-[#8b8ff8] to-[#a5b4fc] py-6 shadow-[0_20px_60px_rgba(124,131,253,0.25)] md:flex">

      {/* Logo mark */}
      <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-2xl bg-white/25">
        <span className="text-sm font-extrabold text-white">M</span>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center gap-1.5">
        {navItems.map((item) => {
          const Icon = item.icon
          const active = isActive(item)

          return (
            <Link
              key={item.href}
              href={item.href}
              title={item.title}
              className={`group relative flex flex-col items-center gap-0.5 rounded-2xl p-2.5 transition-all ${
                active
                  ? 'bg-white/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]'
                  : 'hover:bg-white/20'
              }`}
            >
              <Icon className={`h-[18px] w-[18px] ${active ? 'text-white' : 'text-white/75'}`} />
              <span className={`text-[9px] font-semibold leading-none ${active ? 'text-white' : 'text-white/60'}`}>
                {item.title.split(' ')[0]}
              </span>

              {active && (
                <span className="absolute -right-1 top-1/2 h-4 w-1 -translate-y-1/2 rounded-l-full bg-white/70" />
              )}
            </Link>
          )
        })}
      </div>

      <div className="mt-auto">
        <LogoutButton />
      </div>
    </aside>
  )
}
