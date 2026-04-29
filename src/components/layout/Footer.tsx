'use client'

import Link from 'next/link'
import { Heart, Lock } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

export function Footer() {
  const { lang } = useLanguage()
  const isFr = lang === 'fr'

  const nav = [
    { label: isFr ? 'Accueil' : 'Home', href: '/' },
    { label: isFr ? 'Fonctionnalites' : 'Features', href: '/fonctionnalites' },
    { label: isFr ? 'A propos' : 'About', href: '/a-propos' },
    { label: isFr ? 'Contact' : 'Contact', href: '/contact' },
  ]

  const ressources = [
    { label: isFr ? 'Modele Big Five' : 'Big Five model', href: '/fonctionnalites' },
    { label: isFr ? 'Journal de reves' : 'Dream journal', href: '/fonctionnalites' },
    { label: isFr ? 'Suivi quotidien' : 'Daily tracking', href: '/fonctionnalites' },
    { label: isFr ? 'Entretien IA' : 'AI interview', href: '/se-connecter' },
  ]

  const legal = [
    { label: isFr ? 'Confidentialite' : 'Privacy', href: '#' },
    { label: isFr ? "Conditions d'utilisation" : 'Terms of use', href: '#' },
    { label: isFr ? 'Mentions legales' : 'Legal notice', href: '#' },
    { label: 'Cookies', href: '#' },
  ]

  return (
    <footer className="border-t border-[#b793e6]/10 bg-[#F8F5FF] backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

          <div className="space-y-4 sm:col-span-2 lg:col-span-1">
            <div>
              <span className="bg-gradient-to-r from-[#895EF8] to-[#A987FF] bg-clip-text text-xl font-extrabold text-transparent drop-shadow-[0_1px_0_rgba(255,255,255,0.6)]">
                Mindly
              </span>
              <p className="mt-0.5 text-[9px] font-extrabold uppercase tracking-widest text-[#6F4DD7]">
                {isFr ? 'Bien-etre & IA' : 'Wellness & AI'}
              </p>
            </div>
            <p className="max-w-xs text-xs leading-6 text-[#b793e6]">
              {isFr
                ? "Plateforme de bien-etre mental propulsee par l'intelligence artificielle. Analyse Big Five, journal de reves, suivi quotidien et accompagnement personnalise."
                : 'AI-powered mental wellness platform. Big Five analysis, dream journal, daily tracking, and personalized support.'}
            </p>
            <div className="flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#b793e6]/10 text-[10px]">
                <Lock className="h-3 w-3 text-[#5b3fe6]" />
              </span>
              <span className="text-[10px] text-[#b793e6]">{isFr ? 'Donnees chiffrees · Confidentialite garantie' : 'Encrypted data · Guaranteed confidentiality'}</span>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b793e6]">{isFr ? 'Navigation' : 'Navigation'}</p>
            <ul className="space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-xs text-[#b793e6] transition hover:text-[#b793e6]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b793e6]">{isFr ? 'Ressources' : 'Resources'}</p>
            <ul className="space-y-2.5">
              {ressources.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-xs text-[#b793e6] transition hover:text-[#b793e6]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b793e6]">{isFr ? 'Legal' : 'Legal'}</p>
            <ul className="space-y-2.5">
              {legal.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-xs text-[#b793e6] transition hover:text-[#b793e6]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-[#b793e6]/8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-4 sm:flex-row">
          <p className="text-[11px] text-[#b793e6]">
            © 2025 Mindly — {isFr ? 'Tous droits reserves' : 'All rights reserved'}
          </p>
          <p className="text-[11px] text-[#b793e6]">
            {isFr ? 'Fait avec' : 'Made with'} <Heart className="mx-1 inline h-3.5 w-3.5 text-[#b772d5]" /> {isFr ? 'pour le bien-etre mental · Tunis, Tunisie' : 'for mental wellness · Tunis, Tunisia'}
          </p>
        </div>
      </div>
    </footer>
  )
}
