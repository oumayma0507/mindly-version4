'use client'

import { useLanguage } from '@/contexts/LanguageContext'

function PhraseRow({ phrases }: { phrases: string[] }) {
  return (
    <div className="flex shrink-0 items-center">
      {phrases.map((phrase, index) => (
        <div
          key={index}
          className="relative flex h-10 items-center bg-white px-5 whitespace-nowrap text-[12.5px] font-medium text-[#6F4DD7]"
        >
          {phrase}
          <span className="pointer-events-none absolute right-0 top-1/2 h-5 w-px -translate-y-1/2 rounded-full bg-[#CFC3EC]" />
        </div>
      ))}
    </div>
  )
}

export function AnnonceAccompagnement() {
  const { t } = useLanguage()

  return (
    <div className="border-y border-[#E9E5F5] bg-[#F8F5FF]">
      <div className="flex w-full items-stretch overflow-hidden text-[#6F4DD7]">
        <div className="min-w-0 flex-1 overflow-hidden">
          <div className="marquee-track flex w-max items-center">
            <PhraseRow phrases={t.annonce.phrases} />
            <PhraseRow phrases={t.annonce.phrases} />
          </div>
        </div>
      </div>

      <style jsx>{`
        .marquee-track {
          animation: marquee-scroll 44s linear infinite;
          will-change: transform;
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }
        @keyframes marquee-scroll {
          from { transform: translate3d(0, 0, 0); }
          to   { transform: translate3d(-50%, 0, 0); }
        }
      `}</style>
    </div>
  )
}


