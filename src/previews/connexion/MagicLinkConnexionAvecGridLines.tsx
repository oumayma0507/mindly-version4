// PREVIEW ONLY - Ne pas utiliser en production
//
// ANIMATION : Animated Grid Lines (SVG + CSS keyframes)
// ÉLÉMENT   : Background de la page Connexion (derrière tout le contenu)
// OÙ APPLIQUER DANS LE VRAI CODE :
//   Fichier : src/components/se-connecter/MagicLinkConnexion.tsx
//   Remplacer le background par <AnimatedGrid /> dans un <div className="relative overflow-hidden">
//   Installer : rien (SVG + CSS pur)
//
// EFFET : grille de lignes fines avec un reflet/shimmer lumineux qui se déplace lentement

'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent } from '@/components/ui/card'

type Profil = 'etudiant' | 'psychologue' | 'coach'
interface Erreurs { prenom?: string; nom?: string; email?: string }

const PROFILS: { id: Profil; label: string; emoji: string }[] = [
  { id: 'etudiant', label: 'Étudiant', emoji: '🎓' },
  { id: 'psychologue', label: 'Psychologue', emoji: '🧠' },
  { id: 'coach', label: 'Coach', emoji: '🤝' },
]

// ─── Composant AnimatedGrid ───────────────────────────────────────────────────
function AnimatedGrid({ spacing = 40 }: { spacing?: number }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <style>{`
        @keyframes shimmer-x {
          0%   { transform: translateX(-100%); }
          100% { transform: translateX(200%);  }
        }
        @keyframes shimmer-y {
          0%   { transform: translateY(-100%); }
          100% { transform: translateY(200%);  }
        }
        @keyframes grid-pulse {
          0%, 100% { opacity: 0.5; }
          50%       { opacity: 0.9; }
        }
      `}</style>

      {/* Grille SVG statique */}
      <svg
        aria-hidden
        className="absolute inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="grid" x="0" y="0" width={spacing} height={spacing} patternUnits="userSpaceOnUse">
            <path
              d={`M ${spacing} 0 L 0 0 0 ${spacing}`}
              fill="none"
              stroke="rgba(139,99,245,0.12)"
              strokeWidth="1"
            />
          </pattern>
          {/* Masque radial pour fondre les bords */}
          <radialGradient id="grid-fade" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="white" stopOpacity="1" />
            <stop offset="65%"  stopColor="white" stopOpacity="0.5" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="grid-mask">
            <rect width="100%" height="100%" fill="url(#grid-fade)" />
          </mask>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" mask="url(#grid-mask)" />
      </svg>

      {/* Shimmer horizontal — ligne lumineuse qui traverse */}
      <div style={{
        position: 'absolute',
        top: '30%',
        left: 0,
        right: 0,
        height: '1px',
        background: 'linear-gradient(90deg, transparent 0%, rgba(139,99,245,0.6) 40%, rgba(208,110,247,0.8) 50%, rgba(139,99,245,0.6) 60%, transparent 100%)',
        animation: 'shimmer-x 5s 0.5s ease-in-out infinite',
        filter: 'blur(0.5px)',
      }} />

      {/* Shimmer horizontal 2 — décalé */}
      <div style={{
        position: 'absolute',
        top: '65%',
        left: 0,
        right: 0,
        height: '1px',
        background: 'linear-gradient(90deg, transparent 0%, rgba(139,99,245,0.4) 40%, rgba(208,110,247,0.6) 50%, rgba(139,99,245,0.4) 60%, transparent 100%)',
        animation: 'shimmer-x 7s 2s ease-in-out infinite',
        filter: 'blur(0.5px)',
      }} />

      {/* Shimmer vertical */}
      <div style={{
        position: 'absolute',
        left: '45%',
        top: 0,
        bottom: 0,
        width: '1px',
        background: 'linear-gradient(180deg, transparent 0%, rgba(139,99,245,0.5) 40%, rgba(208,110,247,0.7) 50%, rgba(139,99,245,0.5) 60%, transparent 100%)',
        animation: 'shimmer-y 9s 1s ease-in-out infinite',
        filter: 'blur(0.5px)',
      }} />
    </div>
  )
}
// ──────────────────────────────────────────────────────────────────────────────

export function MagicLinkConnexionAvecGridLines() {
  const [profil, setProfil] = useState<Profil | null>(null)
  const [prenom, setPrenom] = useState('')
  const [nom, setNom] = useState('')
  const [email, setEmail] = useState('')
  const [erreurs, setErreurs] = useState<Erreurs>({})
  const [envoye, setEnvoye] = useState(false)

  const valider = (): boolean => {
    const nouvellesErreurs: Erreurs = {}
    if (profil === 'etudiant') {
      if (!prenom.trim()) nouvellesErreurs.prenom = 'Le prénom est obligatoire.'
      if (!nom.trim()) nouvellesErreurs.nom = 'Le nom est obligatoire.'
    }
    if (!email.trim()) nouvellesErreurs.email = "L'adresse email est obligatoire."
    else if (!email.includes('@') || !email.includes('.')) nouvellesErreurs.email = "L'adresse email n'est pas valide."
    setErreurs(nouvellesErreurs)
    return Object.keys(nouvellesErreurs).length === 0
  }

  const handleEnvoi = () => { if (!valider()) return; setEnvoye(true) }
  const handleReset = () => { setEnvoye(false); setProfil(null); setPrenom(''); setNom(''); setEmail(''); setErreurs({}) }

  return (
    <section className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center overflow-hidden px-4 py-12">
      {/* ▼▼▼ ANIMATION : grille avec shimmer ▼▼▼ */}
      <AnimatedGrid spacing={40} />
      {/* ▲▲▲ FIN ANIMATION ▲▲▲ */}

      <div className="relative grid w-full gap-12 lg:grid-cols-2 lg:items-center">

        {/* Colonne gauche — branding */}
        <div className="hidden space-y-8 lg:block">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#b793e6]/25 bg-white/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#b793e6]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#b793e6]" />
              Accès sécurisé
            </span>
            <h1 className="text-4xl font-extrabold leading-tight text-[#b793e6]">
              Bienvenue sur{' '}
              <span className="bg-gradient-to-r from-[#faf7fd] to-[#ede0f8] bg-clip-text text-transparent">
                Mindly
              </span>
            </h1>
            <p className="max-w-md text-base leading-7 text-[#b793e6]">
              Connectez-vous sans mot de passe. Nous vous envoyons un lien magique sécurisé
              directement dans votre boîte mail.
            </p>
          </div>

          <div className="space-y-3">
            {[
              { icon: '🔒', text: 'Aucun mot de passe à retenir', sub: 'Lien valable 15 minutes' },
              { icon: '🧠', text: 'Analyse Big Five complète', sub: 'Résultat en moins de 10 min' },
              { icon: '🌙', text: 'Journal de rêves intelligent', sub: 'Vidéo générée automatiquement' },
              { icon: '📊', text: 'Suivi de bien-être', sub: 'Humeur, sommeil, stress' },
            ].map((item) => (
              <div
                key={item.text}
                className="flex items-center gap-4 rounded-2xl border border-[#b793e6]/10 bg-white/70 px-5 py-3 backdrop-blur"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#b793e6] text-base">
                  {item.icon}
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#b793e6]">{item.text}</p>
                  <p className="text-xs text-[#b793e6]">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Colonne droite — formulaire */}
        <div>
          <Card className="overflow-hidden rounded-[32px] border border-white/60 bg-white/85 shadow-[0_20px_60px_rgba(139,99,245,0.12)] backdrop-blur">
            <CardContent className="p-8 sm:p-10">
              {!envoye ? (
                <div className="space-y-6">
                  <div className="space-y-1">
                    <h2 className="text-2xl font-extrabold text-[#b793e6]">Connexion</h2>
                    <p className="text-sm text-[#b793e6]">Choisissez votre profil pour continuer.</p>
                  </div>
                  <div className="space-y-2">
                    <Label className="block text-xs font-semibold uppercase tracking-wide text-[#b793e6]">Votre profil</Label>
                    <div className="grid grid-cols-3 gap-3">
                      {PROFILS.map((p) => {
                        const actif = profil === p.id
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => { setProfil(p.id); setErreurs({}) }}
                            className={`flex flex-col items-center gap-1.5 rounded-2xl border px-3 py-4 text-sm font-semibold ${actif ? 'border-[#b793e6] bg-[#b793e6] text-[#b793e6]' : 'border-[#b793e6] bg-white/80 text-[#b793e6] hover:border-[#b793e6]/40 hover:bg-[#f0e5fa]'}`}
                          >
                            <span className="text-xl">{p.emoji}</span>
                            <span>{p.label}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                  {profil && (
                    <div className="space-y-4">
                      <div className="rounded-2xl bg-[#b793e6] px-4 py-3">
                        <p className="text-xs leading-5 text-[#b793e6]">
                          {profil === 'etudiant' ? "🎓 Première connexion ? Entrez vos informations pour créer votre espace." : "ℹ️ Votre compte a été créé par votre administrateur. Entrez simplement votre email."}
                        </p>
                      </div>
                      {profil === 'etudiant' && (
                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1.5">
                            <Label className="text-xs font-semibold uppercase tracking-wide text-[#b793e6]">Prénom</Label>
                            <Input type="text" placeholder="Marie" value={prenom}
                              onChange={(e) => { setPrenom(e.target.value); if (erreurs.prenom) setErreurs((p) => ({ ...p, prenom: undefined })) }}
                              className={`rounded-2xl border px-4 py-3.5 text-sm outline-none ${erreurs.prenom ? 'border-red-300 bg-red-50 text-red-800' : 'border-[#b793e6] bg-[#b793e6] text-[#b793e6]'}`}
                            />
                            {erreurs.prenom && <p className="flex items-center gap-1 text-xs text-red-500"><span>⚠</span> {erreurs.prenom}</p>}
                          </div>
                          <div className="space-y-1.5">
                            <Label className="text-xs font-semibold uppercase tracking-wide text-[#b793e6]">Nom</Label>
                            <Input type="text" placeholder="Dupont" value={nom}
                              onChange={(e) => { setNom(e.target.value); if (erreurs.nom) setErreurs((p) => ({ ...p, nom: undefined })) }}
                              className={`rounded-2xl border px-4 py-3.5 text-sm outline-none ${erreurs.nom ? 'border-red-300 bg-red-50 text-red-800' : 'border-[#b793e6] bg-[#b793e6] text-[#b793e6]'}`}
                            />
                            {erreurs.nom && <p className="flex items-center gap-1 text-xs text-red-500"><span>⚠</span> {erreurs.nom}</p>}
                          </div>
                        </div>
                      )}
                      <div className="space-y-1.5">
                        <Label className="text-xs font-semibold uppercase tracking-wide text-[#b793e6]">Adresse e-mail</Label>
                        <Input type="email" placeholder="votre@email.com" value={email}
                          onChange={(e) => { setEmail(e.target.value); if (erreurs.email) setErreurs((p) => ({ ...p, email: undefined })) }}
                          onKeyDown={(e) => e.key === 'Enter' && handleEnvoi()}
                          className={`rounded-2xl border px-4 py-3.5 text-sm outline-none ${erreurs.email ? 'border-red-300 bg-red-50 text-red-800' : 'border-[#b793e6] bg-[#b793e6] text-[#b793e6]'}`}
                        />
                        {erreurs.email && <p className="flex items-center gap-1 text-xs text-red-500"><span>⚠</span> {erreurs.email}</p>}
                      </div>
                      <Button onClick={handleEnvoi} className="w-full rounded-2xl bg-gradient-to-r from-[#faf7fd] to-[#ede0f8] px-6 py-3.5 text-sm font-bold text-white shadow-[0_6px_24px_rgba(139,99,245,0.35)] hover:opacity-90">
                        Recevoir mon lien magique →
                      </Button>
                      <div className="flex items-start gap-2 rounded-2xl bg-[#b793e6] px-4 py-3">
                        <span className="mt-0.5 text-sm">🔐</span>
                        <p className="text-xs leading-5 text-[#b793e6]">Lien valable <strong className="text-[#b793e6]">15 minutes</strong> — aucun mot de passe requis.</p>
                      </div>
                    </div>
                  )}
                  {!profil && <p className="text-center text-xs text-[#b793e6]">Sélectionnez un profil pour afficher le formulaire.</p>}
                </div>
              ) : (
                <div className="space-y-6 text-center">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#faf7fd] to-[#ede0f8] shadow-[0_8px_30px_rgba(139,99,245,0.40)]">
                    <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8 text-white" stroke="currentColor" strokeWidth={2.5}>
                      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-extrabold text-[#b793e6]">Email envoyé !</h3>
                    <p className="text-sm leading-6 text-[#b793e6]">Un lien de connexion a été envoyé à</p>
                    <p className="rounded-xl bg-[#b793e6] px-4 py-2 text-sm font-bold text-[#b793e6]">{email}</p>
                  </div>
                  <button onClick={handleReset} className="text-xs font-medium text-[#b793e6] underline underline-offset-2 hover:text-[#b793e6]">
                    Utiliser un autre email
                  </button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
