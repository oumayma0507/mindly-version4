// PREVIEW ONLY - Ne pas utiliser en production
//
// ANIMATION : BorderBeam (MagicUI)
// ÉLÉMENT   : Les cards valeurs dans ValeursAPropos (Confidentialité, Sécurité, Bienveillance, Responsabilité)
// OÙ APPLIQUER DANS LE VRAI CODE :
//   Fichier : src/components/a-propos/ValeursAPropos.tsx
//   Entourer chaque <article> d'un <div className="relative"> et ajouter <BorderBeam> à l'intérieur.
//   Copier la fonction BorderBeam en haut du fichier.
//   Installer : rien (pur CSS)
//
// EFFET : un rayon lumineux tourne en continu autour du bord de chaque card

// ─── Composant BorderBeam (à copier dans le vrai fichier) ─────────────────────
function BorderBeam({
  size = 80,
  duration = 4,
  colorFrom = '#b793e6',
  colorTo = '#d946ef',
}: {
  size?: number
  duration?: number
  colorFrom?: string
  colorTo?: string
}) {
  const id = `beam-${colorFrom.replace('#', '')}`
  return (
    <>
      <style>{`
        @keyframes borderBeamTravel-${id} {
          0%   { offset-distance: 0%;   }
          100% { offset-distance: 100%; }
        }
        .border-beam-${id} {
          position: absolute;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
          overflow: hidden;
          z-index: 0;
        }
        .border-beam-${id}::before {
          content: '';
          position: absolute;
          width: ${size}px;
          height: 2px;
          background: linear-gradient(90deg, ${colorFrom}, ${colorTo}, transparent);
          border-radius: 9999px;
          top: 0;
          left: 0;
          animation: borderBeamTravel-${id} ${duration}s linear infinite;
          offset-path: rect(0 100% 100% 0 round 20px);
          offset-distance: 0%;
        }
      `}</style>
      <span className={`border-beam-${id}`} aria-hidden />
    </>
  )
}
// ──────────────────────────────────────────────────────────────────────────────

const valeurs = [
  {
    icon: '🔒',
    titre: 'Confidentialité',
    description:
      'Toutes vos données personnelles, échanges et rapports restent strictement privés. Aucun partage avec des tiers — jamais, sans exception.',
    citation: '« Votre vie privée est un droit fondamental. »',
    theme: {
      border: '#d9c8ff',
      top: '#b793e6',
      iconBg: '#efe7ff',
      quote: '#7b5be8',
      beamFrom: '#b793e6',
      beamTo: '#b793e6',
    },
  },
  {
    icon: '🛡️',
    titre: 'Sécurité',
    description:
      'La plateforme est protégée par des protocoles avancés : magic link, chiffrement E2E des données et authentification sécurisée.',
    citation: '« Votre sécurité, notre priorité absolue. »',
    theme: {
      border: '#beddff',
      top: '#60a5fa',
      iconBg: '#e8f2ff',
      quote: '#3b82f6',
      beamFrom: '#60a5fa',
      beamTo: '#93c5fd',
    },
  },
  {
    icon: '🤝',
    titre: 'Bienveillance',
    description:
      "Chaque fonctionnalité est pensée avec empathie et respect de l'étudiant, dans un cadre ouvert, sans jugement et profondément encourageant.",
    citation: '« L\u2019humain avant tout, toujours. »',
    theme: {
      border: '#f8c8e1',
      top: '#ec4899',
      iconBg: '#ffe8f3',
      quote: '#ec4899',
      beamFrom: '#ec4899',
      beamTo: '#f9a8d4',
    },
  },
  {
    icon: '⚖️',
    titre: 'Responsabilité',
    description:
      'Nous fournissons des informations fiables, validées par des professionnels certifiés, avec un cadre d\u2019accompagnement sérieux et rigoureux.',
    citation: '« Un accompagnement sérieux, des résultats concrets. »',
    theme: {
      border: '#bdeecf',
      top: '#34d399',
      iconBg: '#e6fff2',
      quote: '#149966',
      beamFrom: '#34d399',
      beamTo: '#6ee7b7',
    },
  },
]

export function ValeursAProposAvecBorderBeam() {
  return (
    <section className='mx-auto max-w-6xl px-4 pb-12'>
      <div className='mb-8 text-center'>
        <span className='inline-flex rounded-full border border-[#d9c7ff] bg-white px-4 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#6f3ee6]'>
          • Nos valeurs fondamentales
        </span>
        <h2 className='mt-4 text-3xl font-extrabold text-[#2f1b82] sm:text-[44px]'>
          Une éthique forte au cœur{' '}
          <span className='bg-gradient-to-r from-[#b793e6] to-[#bb67ff] bg-clip-text text-transparent'>
            de Mindly
          </span>
        </h2>
      </div>

      <div className='grid gap-4 sm:grid-cols-2 xl:grid-cols-4'>
        {valeurs.map((valeur) => (
          // ▼▼▼ CHANGEMENT : ajout de "relative" et <BorderBeam> à l'intérieur ▼▼▼
          <article
            key={valeur.titre}
            className='relative flex flex-col overflow-hidden rounded-[20px] border bg-white px-4 pb-3 pt-5'
            style={{ borderColor: valeur.theme.border }}
          >
            <BorderBeam
              colorFrom={valeur.theme.beamFrom}
              colorTo={valeur.theme.beamTo}
              duration={3 + Math.random() * 2}
            />
            {/* ▲▲▲ FIN DU CHANGEMENT ▲▲▲ */}

            <div className='absolute left-0 right-0 top-0 h-[3px]' style={{ background: valeur.theme.top }} />

            <div className='mb-4 flex items-center gap-3'>
              <div
                className='inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg'
                style={{ background: valeur.theme.iconBg }}
              >
                {valeur.icon}
              </div>
              <h3 className='text-xl font-extrabold leading-tight text-[#25165f]'>{valeur.titre}</h3>
            </div>

            <p className='text-[15px] leading-[1.85] text-[#536a88]'>{valeur.description}</p>

            <p
              className='mt-4 border-l-2 pl-3 text-[15px] font-semibold italic leading-7'
              style={{ borderColor: valeur.theme.top, color: valeur.theme.quote }}
            >
              {valeur.citation}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
