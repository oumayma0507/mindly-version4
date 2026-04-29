'use client'

import { useState } from 'react'
import { Brain, Clock3, GraduationCap, Handshake, HeartPulse, Lock, MoonStar, ShieldCheck, TriangleAlert } from 'lucide-react'
import type { ComponentType } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent } from '@/components/ui/card'
import { PulsatingButton } from '@/components/ui/pulsating-button'
import { useLanguage } from '@/contexts/LanguageContext'

type Profil = 'etudiant' | 'psychologue' | 'coach'

interface Erreurs {
  prenom?: string
  nom?: string
  email?: string
}

export function MagicLinkConnexion() {
  const { lang } = useLanguage()
  const isFr = lang === 'fr'
  const [profil, setProfil] = useState<Profil | null>(null)
  const [prenom, setPrenom] = useState('')
  const [nom, setNom] = useState('')
  const [email, setEmail] = useState('')
  const [erreurs, setErreurs] = useState<Erreurs>({})
  const [envoye, setEnvoye] = useState(false)

  const PROFILS: { id: Profil; label: string; Icon: ComponentType<{ className?: string }> }[] = [
    { id: 'etudiant', label: isFr ? 'Etudiant' : 'Student', Icon: GraduationCap },
    { id: 'psychologue', label: isFr ? 'Psychologue' : 'Psychologist', Icon: Brain },
    { id: 'coach', label: isFr ? 'Coach' : 'Coach', Icon: Handshake },
  ]

  const valider = (): boolean => {
    const nouvellesErreurs: Erreurs = {}

    if (profil === 'etudiant') {
      if (!prenom.trim()) nouvellesErreurs.prenom = isFr ? 'Le prenom est obligatoire.' : 'First name is required.'
      if (!nom.trim()) nouvellesErreurs.nom = isFr ? 'Le nom est obligatoire.' : 'Last name is required.'
    }

    if (!email.trim()) {
      nouvellesErreurs.email = isFr ? "L'adresse email est obligatoire." : 'Email address is required.'
    } else if (!email.includes('@') || !email.includes('.')) {
      nouvellesErreurs.email = isFr ? "L'adresse email n'est pas valide." : 'Email address is not valid.'
    }

    setErreurs(nouvellesErreurs)
    return Object.keys(nouvellesErreurs).length === 0
  }

  const handleEnvoi = () => {
    if (!valider()) return
    setEnvoye(true)
  }

  const handleReset = () => {
    setEnvoye(false)
    setProfil(null)
    setPrenom('')
    setNom('')
    setEmail('')
    setErreurs({})
  }

  return (
    <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center px-4 py-12">
      <div className="grid w-full gap-12 lg:grid-cols-2 lg:items-center">

        {/* Colonne gauche — branding */}
        <div className="hidden space-y-8 lg:block">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#b793e6]/25 bg-white/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-black">
              <span className="h-1.5 w-1.5 rounded-full bg-[#895EF8]" />
              {isFr ? 'Acces securise' : 'Secure access'}
            </span>
            <h1 className="text-4xl font-extrabold leading-tight text-[#3B2A5A]">
              {isFr ? 'Bienvenue sur ' : 'Welcome to '}
              <span className="bg-gradient-to-r from-[#895EF8] to-[#A987FF] bg-clip-text text-transparent">
                Mindly
              </span>
            </h1>
            <p className="max-w-md text-base leading-7 text-black">
              {isFr
                ? 'Connectez-vous sans mot de passe. Nous vous envoyons un lien magique securise directement dans votre boite mail.'
                : 'Sign in without a password. We send you a secure magic link directly to your inbox.'}
            </p>
          </div>

          <div className="space-y-3">
            {[
              { Icon: Lock, text: isFr ? 'Aucun mot de passe a retenir' : 'No password to remember', sub: isFr ? 'Lien valable 15 minutes' : 'Link valid for 15 minutes' },
              { Icon: Brain, text: isFr ? 'Analyse Big Five complete' : 'Complete Big Five analysis', sub: isFr ? 'Resultat en moins de 10 min' : 'Result in under 10 min' },
              { Icon: MoonStar, text: isFr ? 'Journal de reves intelligent' : 'Smart dream journal', sub: isFr ? 'Video generee automatiquement' : 'Video generated automatically' },
              { Icon: HeartPulse, text: isFr ? 'Suivi de bien-etre' : 'Wellness tracking', sub: isFr ? 'Humeur, sommeil, stress' : 'Mood, sleep, stress' },
            ].map((item) => (
              <div
                key={item.text}
                className="flex items-center gap-4 rounded-2xl border border-[#b793e6]/10 bg-white/70 px-5 py-3 backdrop-blur"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f3ebff] text-base">
                  <item.Icon className="h-4 w-4 text-[#5b3fe6]" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-black">{item.text}</p>
                  <p className="text-xs text-black">{item.sub}</p>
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

                  {/* Titre */}
                  <div className="space-y-1">
                    <h2 className="text-2xl font-extrabold text-[#3B2A5A]">{isFr ? 'Connexion' : 'Sign in'}</h2>
                    <p className="text-sm text-black">
                      {isFr ? 'Choisissez votre profil pour continuer.' : 'Choose your profile to continue.'}
                    </p>
                  </div>

                  {/* Étape 1 — Choix du profil */}
                  <div className="space-y-2">
                    <Label className="block text-xs font-semibold uppercase tracking-wide text-black">
                      {isFr ? 'Votre profil' : 'Your profile'}
                    </Label>
                    <div className="grid grid-cols-3 gap-3">
                      {PROFILS.map((p) => {
                        const actif = profil === p.id
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => {
                              setProfil(p.id)
                              setErreurs({})
                            }}
                            className={`flex flex-col items-center gap-1.5 rounded-2xl border px-3 py-4 text-sm font-semibold ${
                              actif
                                ? 'border-[#b772d5] bg-white text-black shadow-[0_0_0_3px_rgba(183,114,213,0.12)]'
                                : 'border-[#b793e6] bg-white text-black hover:border-[#b793e6]/60'
                            }`}
                          >
                            <p.Icon className="h-5 w-5" />
                            <span>{p.label}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Étape 2 — Formulaire conditionnel */}
                  {profil && (
                    <div className="space-y-4">

                      {/* Message info */}
                      <div className="rounded-2xl border border-[#e5d9fb] bg-white px-4 py-3">
                        <p className="text-xs leading-5 text-black">
                          {profil === 'etudiant'
                            ? isFr
                              ? 'Premiere connexion ? Entrez vos informations pour creer votre espace.'
                              : 'First login? Enter your information to create your space.'
                            : isFr
                              ? 'Votre compte a ete cree par votre administrateur. Entrez simplement votre email.'
                              : 'Your account was created by your administrator. Just enter your email.'}
                        </p>
                      </div>

                      {/* Champs Étudiant : prénom + nom */}
                      {profil === 'etudiant' && (
                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1.5">
                            <Label className="text-xs font-semibold uppercase tracking-wide text-black">
                              {isFr ? 'Prenom' : 'First name'}
                            </Label>
                            <Input
                              type="text"
                              placeholder={isFr ? 'Marie' : 'Maria'}
                              value={prenom}
                              onChange={(e) => {
                                setPrenom(e.target.value)
                                if (erreurs.prenom) setErreurs((prev) => ({ ...prev, prenom: undefined }))
                              }}
                              className={`rounded-2xl border px-4 py-3.5 text-sm outline-none ${
                                erreurs.prenom
                                  ? 'border-red-300 bg-red-50 text-red-800 placeholder:text-red-300'
                                  : 'border-[#b793e6] bg-white text-black placeholder:text-slate-400'
                              }`}
                            />
                            {erreurs.prenom && (
                              <p className="flex items-center gap-1 text-xs text-red-500">
                                <TriangleAlert className="h-3.5 w-3.5" /> {erreurs.prenom}
                              </p>
                            )}
                          </div>

                          <div className="space-y-1.5">
                            <Label className="text-xs font-semibold uppercase tracking-wide text-black">
                              {isFr ? 'Nom' : 'Last name'}
                            </Label>
                            <Input
                              type="text"
                              placeholder={isFr ? 'Dupont' : 'Smith'}
                              value={nom}
                              onChange={(e) => {
                                setNom(e.target.value)
                                if (erreurs.nom) setErreurs((prev) => ({ ...prev, nom: undefined }))
                              }}
                              className={`rounded-2xl border px-4 py-3.5 text-sm outline-none ${
                                erreurs.nom
                                  ? 'border-red-300 bg-red-50 text-red-800 placeholder:text-red-300'
                                  : 'border-[#b793e6] bg-white text-black placeholder:text-slate-400'
                              }`}
                            />
                            {erreurs.nom && (
                              <p className="flex items-center gap-1 text-xs text-red-500">
                                <TriangleAlert className="h-3.5 w-3.5" /> {erreurs.nom}
                              </p>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Champ Email — toujours présent */}
                      <div className="space-y-1.5">
                        <Label className="text-xs font-semibold uppercase tracking-wide text-black">
                          {isFr ? 'Adresse e-mail' : 'Email address'}
                        </Label>
                        <Input
                          type="email"
                          placeholder={isFr ? 'votre@email.com' : 'your@email.com'}
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value)
                            if (erreurs.email) setErreurs((prev) => ({ ...prev, email: undefined }))
                          }}
                          onKeyDown={(e) => e.key === 'Enter' && handleEnvoi()}
                          className={`rounded-2xl border px-4 py-3.5 text-sm outline-none ${
                            erreurs.email
                              ? 'border-red-300 bg-red-50 text-red-800 placeholder:text-red-300'
                              : 'border-[#b793e6] bg-white text-black placeholder:text-slate-400'
                          }`}
                        />
                        {erreurs.email && (
                          <p className="flex items-center gap-1 text-xs text-red-500">
                            <TriangleAlert className="h-3.5 w-3.5" /> {erreurs.email}
                          </p>
                        )}
                      </div>

                      {/* Bouton envoi */}
                      <PulsatingButton
                        onClick={handleEnvoi}
                        className="w-full rounded-2xl bg-[#b772d5] px-6 py-3.5 text-sm font-bold text-white shadow-[0_0_0_1px_#b772d5,0_10px_30px_rgba(183,114,213,0.45)] hover:bg-[#a760c4]"
                        pulseColor="#c084fc"
                        duration="1.15s"
                        distance="16px"
                        variant="ripple"
                      >
                        {isFr ? 'Recevoir mon lien magique' : 'Get my magic link'} →
                      </PulsatingButton>

                      <div className="flex items-start gap-2 rounded-2xl border border-[#e5d9fb] bg-white px-4 py-3">
                        <span className="mt-0.5 text-sm"><ShieldCheck className="h-4 w-4 text-[#5b3fe6]" /></span>
                        <p className="text-xs leading-5 text-black">
                          {isFr ? 'Lien valable ' : 'Link valid for '}<strong className="text-black">15 {isFr ? 'minutes' : 'minutes'}</strong>{' '}
                          {isFr
                            ? '— aucun mot de passe requis. Vos donnees sont chiffrees et protegees.'
                            : '— no password required. Your data is encrypted and protected.'}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Invitation si aucun profil sélectionné */}
                  {!profil && (
                    <p className="text-center text-xs text-black">
                      {isFr ? 'Selectionnez un profil pour afficher le formulaire.' : 'Select a profile to display the form.'}
                    </p>
                  )}
                </div>

              ) : (
                /* Étape 4 — Confirmation */
                <div className="space-y-6 text-center">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#e5d9fb] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.08)]">
                    <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8 text-[#b772d5]" stroke="currentColor" strokeWidth={2.5}>
                      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-extrabold text-[#3B2A5A]">{isFr ? 'Email envoye !' : 'Email sent!'}</h3>
                    <p className="text-sm leading-6 text-black">
                      {isFr ? 'Un lien de connexion a ete envoye a' : 'A login link has been sent to'}
                    </p>
                    <p className="rounded-xl border border-[#e5d9fb] bg-white px-4 py-2 text-sm font-bold text-black">
                      {email}
                    </p>
                    <p className="text-sm text-black">
                      {isFr ? 'Verifiez votre boite mail et vos spams.' : 'Check your inbox and spam folder.'}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#e5d9fb] bg-white px-4 py-3 text-left">
                    <p className="text-xs leading-5 text-black">
                      <Clock3 className="mr-1 inline h-3.5 w-3.5 align-[-2px]" />
                      {isFr ? 'Le lien expire dans ' : 'The link expires in '}<strong className="text-black">15 {isFr ? 'minutes' : 'minutes'}</strong>.
                      {isFr ? ' Si vous ne le trouvez pas, verifiez vos spams ou reessayez.' : " If you can't find it, check spam or try again."}
                    </p>
                  </div>

                  <button
                    onClick={handleReset}
                    className="text-xs font-medium text-black underline underline-offset-2 hover:text-black"
                  >
                    {isFr ? 'Utiliser un autre email' : 'Use another email'}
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
