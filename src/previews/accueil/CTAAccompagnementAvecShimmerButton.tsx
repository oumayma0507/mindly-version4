// PREVIEW ONLY - Ne pas utiliser en production
//
// ANIMATION : ShimmerButton (MagicUI)
// ÉLÉMENT   : Le bouton CTA "Commencer gratuitement →" dans CTAAccompagnement
// OÙ APPLIQUER DANS LE VRAI CODE :
//   Fichier : src/components/accompagnement/CTAAccompagnement.tsx
//   Remplacer le <Link> du bouton par <ShimmerLink> ci-dessous.
//   Copier aussi le composant ShimmerLink + le style CSS.
//   Installer : rien (aucune dépendance supplémentaire)
//
// EFFET : un reflet lumineux traverse le bouton de gauche à droite en boucle

import Link from 'next/link'

// ─── Composant ShimmerLink (à copier dans le vrai fichier) ────────────────────
function ShimmerLink({
  href,
  children,
  className,
}: {
  href: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <Link
      href={href}
      className={`relative inline-flex items-center justify-center overflow-hidden ${className ?? ''}`}
    >
      {/* Reflet qui balaie de gauche à droite */}
      <span
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.55) 50%, transparent 100%)',
          animation: 'shimmerSweep 2.4s ease-in-out infinite',
          transform: 'translateX(-100%)',
        }}
      />
      <style>{`
        @keyframes shimmerSweep {
          0%   { transform: translateX(-100%); }
          60%  { transform: translateX(100%);  }
          100% { transform: translateX(100%);  }
        }
      `}</style>
      <span className="relative z-10">{children}</span>
    </Link>
  )
}
// ──────────────────────────────────────────────────────────────────────────────

export function CTAAccompagnementAvecShimmerButton() {
  return (
    <section className='mx-auto max-w-3xl px-6 pb-14 pt-3'>
      <div className='mx-auto max-w-lg overflow-hidden rounded-[1.5rem] border border-[#b793e6] bg-gradient-to-br from-[#b89bdc] via-[#c9ace4] to-[#d99db2] px-5 py-7 text-center shadow-[0_12px_28px_rgba(139,99,245,0.2)]'>
        <div className='text-[30px] leading-none'>🎓</div>

        <h2 className='mt-4 text-[26px] font-extrabold leading-tight text-white sm:text-[30px]'>
          Tu es étudiant·e ? C&apos;est fait <span className='italic'>pour toi.</span>
        </h2>

        <p className='mx-auto mt-3 max-w-md text-[14px] leading-6 text-white/85'>
          Gratuit. Confidentiel. Disponible maintenant via ton université.
        </p>

        {/* ▼▼▼ CHANGEMENT : bouton avec ShimmerLink ▼▼▼ */}
        <div className='mt-5 flex justify-center'>
          <ShimmerLink
            href='/se-connecter'
            className='rounded-xl bg-white px-7 py-2.5 text-[15px] font-bold text-[#7d3dbd] shadow-sm transition hover:bg-white/90'
          >
            Commencer gratuitement →
          </ShimmerLink>
        </div>
        {/* ▲▲▲ FIN DU CHANGEMENT ▲▲▲ */}
      </div>
    </section>
  )
}
