// PREVIEW ONLY - Ne pas utiliser en production
//
// ANIMATION : ShimmerButton (MagicUI)
// ÉLÉMENT   : Le bouton "Recevoir mon lien magique →" dans MagicLinkConnexion
// OÙ APPLIQUER DANS LE VRAI CODE :
//   Fichier : src/components/se-connecter/MagicLinkConnexion.tsx
//   Remplacer le <Button> (lignes 251-255) par <ShimmerButton>.
//   Copier ShimmerButton en haut du fichier.
//   Installer : rien
//
// EFFET : reflet lumineux qui balaie le bouton en continu → attire l'œil vers l'action principale

'use client'

import { useState } from 'react'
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

// ─── Composant ShimmerButton (à copier dans le vrai fichier) ──────────────────
function ShimmerButton({
  onClick,
  className,
  children,
}: {
  onClick: () => void
  className?: string
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative inline-flex w-full items-center justify-center overflow-hidden ${className ?? ''}`}
    >
      {/* Rayon de shimmer */}
      <span
        aria-hidden
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '60%',
          height: '100%',
          background:
            'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.45) 50%, transparent 100%)',
          animation: 'shimmerBtn 2.2s ease-in-out infinite',
          transform: 'translateX(-100%)',
        }}
      />
      <style>{`
        @keyframes shimmerBtn {
          0%   { transform: translateX(-100%); }
          55%  { transform: translateX(250%); }
          100% { transform: translateX(250%); }
        }
      `}</style>
      <span className="relative z-10">{children}</span>
    </button>
  )
}
// ──────────────────────────────────────────────────────────────────────────────

export function MagicLinkConnexionAvecShimmerButton() {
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
    else if (!email.includes('@') || !email.includes('.')) nouvellesErreurs.email = "Adresse email invalide."
    setErreurs(nouvellesErreurs)
    return Object.keys(nouvellesErreurs).length === 0
  }

  const handleEnvoi = () => { if (!valider()) return; setEnvoye(true) }
  const handleReset = () => { setEnvoye(false); setProfil(null); setPrenom(''); setNom(''); setEmail(''); setErreurs({}) }

  return (
    <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center px-4 py-12">
      <div className="grid w-full gap-12 lg:grid-cols-2 lg:items-center">

        {/* Colonne gauche */}
        <div className="hidden space-y-8 lg:block">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#b793e6]/25 bg-white/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#b793e6]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#b793e6]" />
              Accès sécurisé
            </span>
            <h1 className="text-4xl font-extrabold leading-tight text-[#b793e6]">
              Bienvenue sur{' '}
              <span className="bg-gradient-to-r from-[#faf7fd] to-[#ede0f8] bg-clip-text text-transparent">Mindly</span>
            </h1>
            <p className="max-w-md text-base leading-7 text-[#b793e6]">
              Connectez-vous sans mot de passe. Nous vous envoyons un lien magique sécurisé directement dans votre boîte mail.
            </p>
          </div>
          <div className="space-y-3">
            {[
              { icon: '🔒', text: 'Aucun mot de passe à retenir', sub: 'Lien valable 15 minutes' },
              { icon: '🧠', text: 'Analyse Big Five complète', sub: 'Résultat en moins de 10 min' },
              { icon: '🌙', text: 'Journal de rêves intelligent', sub: 'Vidéo générée automatiquement' },
              { icon: '📊', text: 'Suivi de bien-être', sub: 'Humeur, sommeil, stress' },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-4 rounded-2xl border border-[#b793e6]/10 bg-white/70 px-5 py-3 backdrop-blur">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#b793e6] text-base">{item.icon}</span>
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
                          <button key={p.id} type="button" onClick={() => { setProfil(p.id); setErreurs({}) }}
                            className={`flex flex-col items-center gap-1.5 rounded-2xl border px-3 py-4 text-sm font-semibold ${actif ? 'border-[#b793e6] bg-[#b793e6] text-[#b793e6]' : 'border-[#b793e6] bg-white/80 text-[#b793e6] hover:border-[#b793e6]/40'}`}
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
                      {profil === 'etudiant' && (
                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1.5">
                            <Label className="text-xs font-semibold uppercase tracking-wide text-[#b793e6]">Prénom</Label>
                            <Input type="text" placeholder="Marie" value={prenom} onChange={(e) => setPrenom(e.target.value)}
                              className={`rounded-2xl border px-4 py-3.5 text-sm ${erreurs.prenom ? 'border-red-300 bg-red-50' : 'border-[#b793e6] bg-[#b793e6]'}`} />
                          </div>
                          <div className="space-y-1.5">
                            <Label className="text-xs font-semibold uppercase tracking-wide text-[#b793e6]">Nom</Label>
                            <Input type="text" placeholder="Dupont" value={nom} onChange={(e) => setNom(e.target.value)}
                              className={`rounded-2xl border px-4 py-3.5 text-sm ${erreurs.nom ? 'border-red-300 bg-red-50' : 'border-[#b793e6] bg-[#b793e6]'}`} />
                          </div>
                        </div>
                      )}
                      <div className="space-y-1.5">
                        <Label className="text-xs font-semibold uppercase tracking-wide text-[#b793e6]">Adresse e-mail</Label>
                        <Input type="email" placeholder="votre@email.com" value={email}
                          onChange={(e) => setEmail(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleEnvoi()}
                          className={`rounded-2xl border px-4 py-3.5 text-sm ${erreurs.email ? 'border-red-300 bg-red-50' : 'border-[#b793e6] bg-[#b793e6]'}`} />
                        {erreurs.email && <p className="text-xs text-red-500">⚠ {erreurs.email}</p>}
                      </div>

                      {/* ▼▼▼ CHANGEMENT : Button → ShimmerButton ▼▼▼ */}
                      <ShimmerButton
                        onClick={handleEnvoi}
                        className="rounded-2xl bg-gradient-to-r from-[#faf7fd] to-[#ede0f8] px-6 py-3.5 text-sm font-bold text-white shadow-[0_6px_24px_rgba(139,99,245,0.35)]"
                      >
                        Recevoir mon lien magique →
                      </ShimmerButton>
                      {/* ▲▲▲ FIN DU CHANGEMENT ▲▲▲ */}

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
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#faf7fd] to-[#ede0f8]">
                    <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8 text-white" stroke="currentColor" strokeWidth={2.5}>
                      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-extrabold text-[#b793e6]">Email envoyé !</h3>
                  <p className="rounded-xl bg-[#b793e6] px-4 py-2 text-sm font-bold text-[#b793e6]">{email}</p>
                  <button onClick={handleReset} className="text-xs font-medium text-[#b793e6] underline">Utiliser un autre email</button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
