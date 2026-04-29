// PREVIEW ONLY - Ne pas utiliser en production
//
// ANIMATION : Spotlight souris + Aurora raffiné + Entrées staggered + Succès animé
// ÉLÉMENT   : Page Connexion complète (fond + carte + bouton + succès)
// OÙ APPLIQUER DANS LE VRAI CODE :
//   Fichier : src/components/se-connecter/MagicLinkConnexion.tsx
//   1. Copier AuroraRefined en haut du fichier
//   2. Ajouter useRef + handleMouseMove sur la section
//   3. Ajouter les <style> keyframes dans le <section> (ou dans globals.css)
//   4. Appliquer les classes d'animation sur les éléments gauche
//   5. Remplacer le bouton par la version sweep-gradient
//   6. Remplacer l'écran succès par la version sparkles
//   Installer : rien (CSS + React pur)
//
// EFFETS :
//   1. Spotlight radial interactif (suit la souris, style Vercel/Linear)
//   2. Aurora blobs raffinés — 5 blobs, courbes variées, sans saccade
//   3. Badge + titre + sous-titre : entrée séquentielle au montage
//   4. Feature cards gauche : fade-up staggered (délai 0.3s–0.6s)
//   5. Feature cards : hover lift + border + shadow subtils
//   6. Profile buttons : scale + shadow doux au clic
//   7. Inputs : focus ring violet animé
//   8. Bouton CTA : gradient qui défile en boucle + scale au hover/active
//   9. Carte : glow border qui pulse doucement en continu
//  10. Succès : checkmark SVG dessiné (stroke-dashoffset) + 8 sparkles en étoile

'use client'

import { useState, useRef } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent } from '@/components/ui/card'

type Profil = 'etudiant' | 'psychologue' | 'coach'
interface Erreurs { prenom?: string; nom?: string; email?: string }

const PROFILS = [
  { id: 'etudiant'    as const, label: 'Étudiant',    emoji: '🎓' },
  { id: 'psychologue' as const, label: 'Psychologue', emoji: '🧠' },
  { id: 'coach'       as const, label: 'Coach',       emoji: '🤝' },
]

const FEATURES = [
  { icon: '🔒', text: 'Aucun mot de passe à retenir', sub: 'Lien valable 15 minutes' },
  { icon: '🧠', text: 'Analyse Big Five complète',     sub: 'Résultat en moins de 10 min' },
  { icon: '🌙', text: 'Journal de rêves intelligent',  sub: 'Vidéo générée automatiquement' },
  { icon: '📊', text: 'Suivi de bien-être',            sub: 'Humeur, sommeil, stress' },
]

// 8 directions (cercle complet) pour les sparkles du succès
const SPARKLES: { tx: string; ty: string }[] = [
  { tx: '44px',  ty: '0px'   },
  { tx: '31px',  ty: '-31px' },
  { tx: '0px',   ty: '-44px' },
  { tx: '-31px', ty: '-31px' },
  { tx: '-44px', ty: '0px'   },
  { tx: '-31px', ty: '31px'  },
  { tx: '0px',   ty: '44px'  },
  { tx: '31px',  ty: '31px'  },
]

// ─── Aurora raffiné (5 blobs, courbes irrégulières) ──────────────────────────
function AuroraRefined() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <style>{`
        @keyframes ar1{0%,100%{transform:translate(0,0) scale(1)}25%{transform:translate(6%,-8%) scale(1.10)}50%{transform:translate(-4%,5%) scale(.94)}75%{transform:translate(3%,10%) scale(1.05)}}
        @keyframes ar2{0%,100%{transform:translate(0,0) scale(1)}30%{transform:translate(-8%,6%) scale(1.14)}60%{transform:translate(5%,-8%) scale(.88)}}
        @keyframes ar3{0%,100%{transform:translate(0,0) scale(1)}40%{transform:translate(10%,4%) scale(1.08)}80%{transform:translate(-6%,-3%) scale(.96)}}
        @keyframes ar4{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(-5%,8%) scale(1.12)}}
        @keyframes ar5{0%,100%{transform:translate(0,0) scale(1)}35%{transform:translate(7%,-5%) scale(1.06)}70%{transform:translate(-3%,6%) scale(.92)}}
      `}</style>
      <div style={{position:'absolute',bottom:'-20%',left:'-12%',width:'65%',height:'65%',borderRadius:'50%',background:'radial-gradient(circle,rgba(139,99,245,.30) 0%,transparent 70%)',animation:'ar1 16s ease-in-out infinite',filter:'blur(48px)'}}/>
      <div style={{position:'absolute',top:'-20%',right:'-15%',width:'60%',height:'60%',borderRadius:'50%',background:'radial-gradient(circle,rgba(208,110,247,.28) 0%,transparent 70%)',animation:'ar2 21s ease-in-out infinite',filter:'blur(56px)'}}/>
      <div style={{position:'absolute',top:'25%',left:'20%',width:'46%',height:'46%',borderRadius:'50%',background:'radial-gradient(circle,rgba(88,58,210,.17) 0%,transparent 70%)',animation:'ar3 13s ease-in-out infinite',filter:'blur(42px)'}}/>
      <div style={{position:'absolute',top:'-10%',left:'15%',width:'40%',height:'40%',borderRadius:'50%',background:'radial-gradient(circle,rgba(180,155,255,.20) 0%,transparent 70%)',animation:'ar4 19s 2s ease-in-out infinite',filter:'blur(52px)'}}/>
      <div style={{position:'absolute',bottom:'2%',right:'8%',width:'38%',height:'38%',borderRadius:'50%',background:'radial-gradient(circle,rgba(245,167,247,.23) 0%,transparent 70%)',animation:'ar5 14s 3s ease-in-out infinite',filter:'blur(44px)'}}/>
    </div>
  )
}
// ──────────────────────────────────────────────────────────────────────────────

export function MagicLinkConnexionAvecSpotlight() {
  const [profil, setProfil] = useState<Profil | null>(null)
  const [prenom, setPrenom]  = useState('')
  const [nom, setNom]        = useState('')
  const [email, setEmail]    = useState('')
  const [erreurs, setErreurs] = useState<Erreurs>({})
  const [envoye, setEnvoye]  = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  // Met à jour les CSS vars --mx/--my sans passer par le state React (zéro re-render)
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!sectionRef.current) return
    const r = sectionRef.current.getBoundingClientRect()
    sectionRef.current.style.setProperty('--mx', `${e.clientX - r.left}px`)
    sectionRef.current.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  const valider = (): boolean => {
    const err: Erreurs = {}
    if (profil === 'etudiant') {
      if (!prenom.trim()) err.prenom = 'Le prénom est obligatoire.'
      if (!nom.trim())   err.nom    = 'Le nom est obligatoire.'
    }
    if (!email.trim()) err.email = "L'adresse email est obligatoire."
    else if (!email.includes('@') || !email.includes('.')) err.email = "Adresse email invalide."
    setErreurs(err)
    return Object.keys(err).length === 0
  }

  const handleEnvoi = () => { if (!valider()) return; setEnvoye(true) }
  const handleReset = () => {
    setEnvoye(false); setProfil(null)
    setPrenom(''); setNom(''); setEmail(''); setErreurs({})
  }

  return (
    <>
      {/* ── Toutes les @keyframes centralisées ── */}
      <style>{`
        /* Entrées */
        @keyframes badge-in   { from{opacity:0;transform:translateY(-8px)} to{opacity:1;transform:translateY(0)} }
        @keyframes title-in   { from{opacity:0;transform:translateX(-12px)} to{opacity:1;transform:translateX(0)} }
        @keyframes sub-in     { from{opacity:0} to{opacity:1} }
        @keyframes fade-up    { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }

        /* Carte */
        @keyframes glow-pulse {
          0%,100% { box-shadow: 0 20px 60px rgba(139,99,245,.13), 0 0 0 0 rgba(139,99,245,0); }
          50%     { box-shadow: 0 20px 60px rgba(139,99,245,.26), 0 0 0 8px rgba(139,99,245,.05); }
        }

        /* Bouton CTA */
        @keyframes sweep-btn {
          0%   { background-position: 0% center; }
          50%  { background-position: 100% center; }
          100% { background-position: 0% center; }
        }

        /* Succès — cercle */
        @keyframes spin-in {
          from { transform: scale(.45) rotate(-18deg); opacity: 0; }
          to   { transform: scale(1)   rotate(0deg);  opacity: 1; }
        }

        /* Succès — trait checkmark */
        @keyframes draw-check {
          from { stroke-dashoffset: 30; }
          to   { stroke-dashoffset: 0;  }
        }

        /* Succès — sparkles */
        @keyframes spark {
          0%   { transform: translate(0, 0) scale(0);   opacity: 1; }
          70%  { opacity: .7; }
          100% { transform: translate(var(--tx), var(--ty)) scale(.6); opacity: 0; }
        }
      `}</style>

      <section
        ref={sectionRef}
        onMouseMove={handleMouseMove}
        className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center overflow-hidden px-4 py-12"
        style={{ '--mx': '-600px', '--my': '-600px' } as React.CSSProperties}
      >
        {/* 1. Aurora blobs raffinés */}
        <AuroraRefined />

        {/* 2. Spotlight qui suit la souris */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(520px circle at var(--mx) var(--my), rgba(139,99,245,0.14) 0%, transparent 70%)',
          }}
        />

        <div className="relative grid w-full gap-12 lg:grid-cols-2 lg:items-center">

          {/* ── Colonne gauche — branding ── */}
          <div className="hidden space-y-8 lg:block">
            <div className="space-y-4">

              {/* Badge — entre depuis le haut */}
              <span
                className="inline-flex items-center gap-2 rounded-full border border-[#b793e6]/25 bg-white/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#b793e6]"
                style={{ animation: 'badge-in .5s .08s ease-out both' }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#b793e6]" />
                Accès sécurisé
              </span>

              {/* Titre — entre depuis la gauche */}
              <h1
                className="text-4xl font-extrabold leading-tight text-[#b793e6]"
                style={{ animation: 'title-in .6s .18s ease-out both' }}
              >
                Bienvenue sur{' '}
                <span className="bg-gradient-to-r from-[#faf7fd] to-[#ede0f8] bg-clip-text text-transparent">
                  Mindly
                </span>
              </h1>

              {/* Sous-titre — fade in */}
              <p
                className="max-w-md text-base leading-7 text-[#b793e6]"
                style={{ animation: 'sub-in .7s .32s ease-out both' }}
              >
                Connectez-vous sans mot de passe. Nous vous envoyons un lien magique sécurisé
                directement dans votre boîte mail.
              </p>
            </div>

            {/* Feature cards — fade-up staggeré */}
            <div className="space-y-3">
              {FEATURES.map((item, i) => (
                <div
                  key={item.text}
                  className="flex items-center gap-4 rounded-2xl border border-[#b793e6]/10 bg-white/70 px-5 py-3 backdrop-blur
                             transition-all duration-300
                             hover:-translate-y-0.5 hover:border-[#b793e6]/28 hover:bg-white/88 hover:shadow-[0_8px_24px_rgba(139,99,245,0.11)]"
                  style={{ animation: `fade-up .5s ${.28 + i * .1}s ease-out both` }}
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

          {/* ── Colonne droite — formulaire ── */}
          <div>
            {/* Carte avec glow border pulsé */}
            <Card
              className="overflow-hidden rounded-[32px] border border-white/60 bg-white/88 backdrop-blur"
              style={{ animation: 'glow-pulse 4s ease-in-out infinite' }}
            >
              <CardContent className="p-8 sm:p-10">

                {!envoye ? (
                  <div className="space-y-6">
                    <div className="space-y-1">
                      <h2 className="text-2xl font-extrabold text-[#b793e6]">Connexion</h2>
                      <p className="text-sm text-[#b793e6]">Choisissez votre profil pour continuer.</p>
                    </div>

                    {/* Sélecteur de profil */}
                    <div className="space-y-2">
                      <Label className="block text-xs font-semibold uppercase tracking-wide text-[#b793e6]">
                        Votre profil
                      </Label>
                      <div className="grid grid-cols-3 gap-3">
                        {PROFILS.map((p) => {
                          const actif = profil === p.id
                          return (
                            <button
                              key={p.id}
                              type="button"
                              onClick={() => { setProfil(p.id); setErreurs({}) }}
                              className={`flex flex-col items-center gap-1.5 rounded-2xl border px-3 py-4 text-sm font-semibold
                                          transition-all duration-200
                                          ${actif
                                ? 'border-[#b793e6] bg-[#b793e6] text-[#b793e6] shadow-[0_4px_18px_rgba(139,99,245,.22)] scale-[1.04]'
                                : 'border-[#b793e6] bg-white/80 text-[#b793e6] hover:border-[#b793e6]/40 hover:bg-[#f0e5fa] hover:scale-[1.02] hover:shadow-[0_2px_10px_rgba(139,99,245,.10)]'
                              }`}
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
                            {profil === 'etudiant'
                              ? '🎓 Première connexion ? Entrez vos informations pour créer votre espace.'
                              : 'ℹ️ Votre compte a été créé par votre administrateur. Entrez simplement votre email.'}
                          </p>
                        </div>

                        {profil === 'etudiant' && (
                          <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1.5">
                              <Label className="text-xs font-semibold uppercase tracking-wide text-[#b793e6]">Prénom</Label>
                              <Input
                                type="text"
                                placeholder="Marie"
                                value={prenom}
                                onChange={(e) => { setPrenom(e.target.value); if (erreurs.prenom) setErreurs(p => ({ ...p, prenom: undefined })) }}
                                className={`rounded-2xl border px-4 py-3.5 text-sm outline-none
                                            transition-all duration-200
                                            focus:shadow-[0_0_0_3px_rgba(139,99,245,0.18)]
                                            ${erreurs.prenom
                                  ? 'border-red-300 bg-red-50 text-red-800'
                                  : 'border-[#b793e6] bg-[#b793e6] text-[#b793e6] focus:border-[#b793e6]'}`}
                              />
                              {erreurs.prenom && (
                                <p className="flex items-center gap-1 text-xs text-red-500"><span>⚠</span>{erreurs.prenom}</p>
                              )}
                            </div>
                            <div className="space-y-1.5">
                              <Label className="text-xs font-semibold uppercase tracking-wide text-[#b793e6]">Nom</Label>
                              <Input
                                type="text"
                                placeholder="Dupont"
                                value={nom}
                                onChange={(e) => { setNom(e.target.value); if (erreurs.nom) setErreurs(p => ({ ...p, nom: undefined })) }}
                                className={`rounded-2xl border px-4 py-3.5 text-sm outline-none
                                            transition-all duration-200
                                            focus:shadow-[0_0_0_3px_rgba(139,99,245,0.18)]
                                            ${erreurs.nom
                                  ? 'border-red-300 bg-red-50 text-red-800'
                                  : 'border-[#b793e6] bg-[#b793e6] text-[#b793e6] focus:border-[#b793e6]'}`}
                              />
                              {erreurs.nom && (
                                <p className="flex items-center gap-1 text-xs text-red-500"><span>⚠</span>{erreurs.nom}</p>
                              )}
                            </div>
                          </div>
                        )}

                        <div className="space-y-1.5">
                          <Label className="text-xs font-semibold uppercase tracking-wide text-[#b793e6]">Adresse e-mail</Label>
                          <Input
                            type="email"
                            placeholder="votre@email.com"
                            value={email}
                            onChange={(e) => { setEmail(e.target.value); if (erreurs.email) setErreurs(p => ({ ...p, email: undefined })) }}
                            onKeyDown={(e) => e.key === 'Enter' && handleEnvoi()}
                            className={`rounded-2xl border px-4 py-3.5 text-sm outline-none
                                        transition-all duration-200
                                        focus:shadow-[0_0_0_3px_rgba(139,99,245,0.18)]
                                        ${erreurs.email
                              ? 'border-red-300 bg-red-50 text-red-800'
                              : 'border-[#b793e6] bg-[#b793e6] text-[#b793e6] focus:border-[#b793e6]'}`}
                          />
                          {erreurs.email && (
                            <p className="flex items-center gap-1 text-xs text-red-500"><span>⚠</span>{erreurs.email}</p>
                          )}
                        </div>

                        {/* ── Bouton CTA : gradient défilant + scale hover ── */}
                        <button
                          type="button"
                          onClick={handleEnvoi}
                          className="relative w-full overflow-hidden rounded-2xl px-6 py-3.5 text-sm font-bold text-white
                                     transition-transform duration-150
                                     hover:scale-[1.015] active:scale-[0.98]"
                          style={{
                            background: 'linear-gradient(90deg, #b793e6, #b793e6, #b84cf5, #b793e6)',
                            backgroundSize: '200% 100%',
                            animation: 'sweep-btn 3s ease-in-out infinite',
                            boxShadow: '0 6px 28px rgba(139,99,245,0.42)',
                          }}
                        >
                          Recevoir mon lien magique →
                        </button>

                        <div className="flex items-start gap-2 rounded-2xl bg-[#b793e6] px-4 py-3">
                          <span className="mt-0.5 text-sm">🔐</span>
                          <p className="text-xs leading-5 text-[#b793e6]">
                            Lien valable <strong className="text-[#b793e6]">15 minutes</strong> — aucun mot de passe requis.
                          </p>
                        </div>
                      </div>
                    )}

                    {!profil && (
                      <p className="text-center text-xs text-[#b793e6]">
                        Sélectionnez un profil pour afficher le formulaire.
                      </p>
                    )}
                  </div>

                ) : (
                  /* ── Écran succès animé ── */
                  <div className="space-y-6 text-center">

                    {/* Cercle + checkmark + 8 sparkles */}
                    <div className="relative mx-auto flex h-20 w-20 items-center justify-center">

                      {/* Sparkles en étoile */}
                      {SPARKLES.map((s, i) => (
                        <span
                          key={i}
                          aria-hidden
                          style={{
                            position: 'absolute',
                            top: '50%', left: '50%',
                            width: 7, height: 7,
                            marginTop: -3.5, marginLeft: -3.5,
                            borderRadius: '50%',
                            background: i % 2 === 0 ? '#b793e6' : '#b793e6',
                            '--tx': s.tx,
                            '--ty': s.ty,
                            animation: `spark .75s ${.25 + i * .055}s ease-out both`,
                          } as React.CSSProperties}
                        />
                      ))}

                      {/* Cercle gradient — entre avec spin+scale */}
                      <div
                        className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#faf7fd] to-[#ede0f8] shadow-[0_8px_34px_rgba(139,99,245,0.48)]"
                        style={{ animation: 'spin-in .5s ease-out both' }}
                      >
                        {/* Checkmark SVG dessiné */}
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          className="h-8 w-8"
                          stroke="white"
                          strokeWidth={2.6}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path
                            d="M5 13l4 4L19 7"
                            style={{
                              strokeDasharray: 30,
                              strokeDashoffset: 30,
                              animation: 'draw-check .55s .38s ease-out forwards',
                            }}
                          />
                        </svg>
                      </div>
                    </div>

                    <div className="space-y-2" style={{ animation: 'fade-up .5s .48s ease-out both' }}>
                      <h3 className="text-2xl font-extrabold text-[#b793e6]">Email envoyé !</h3>
                      <p className="text-sm leading-6 text-[#b793e6]">Un lien de connexion a été envoyé à</p>
                      <p className="rounded-xl bg-[#b793e6] px-4 py-2 text-sm font-bold text-[#b793e6]">{email}</p>
                    </div>

                    <button
                      onClick={handleReset}
                      className="text-xs font-medium text-[#b793e6] underline underline-offset-2 hover:text-[#b793e6]"
                      style={{ animation: 'fade-up .5s .65s ease-out both' }}
                    >
                      Utiliser un autre email
                    </button>
                  </div>
                )}

              </CardContent>
            </Card>
          </div>

        </div>
      </section>
    </>
  )
}
