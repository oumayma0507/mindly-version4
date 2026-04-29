'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { useLanguage } from '@/contexts/LanguageContext'

export function FAQAccompagnement() {
  const [open, setOpen] = useState<number | null>(null)
  const { t } = useLanguage()

  return (
    <section className="relative overflow-hidden border-t border-[#E9E5F5] bg-[#F8F5FF] py-14 sm:py-16">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_24%_20%,rgba(137,94,248,0.08),transparent_34%),radial-gradient(circle_at_82%_48%,rgba(137,94,248,0.10),transparent_36%)]" />
      <div className="relative mx-auto max-w-7xl px-4">
        <div className="mb-8 text-center">
          <span className="inline-flex rounded-full border border-[#CDBAF3] bg-[#F8F5FF] px-6 py-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#6245D3]">
            {t.faq.badge}
          </span>
          <h2 className="mt-5 text-4xl font-black text-[#3B2A5A] sm:text-6xl">{t.faq.title}</h2>
          <p className="mx-auto mt-3 max-w-3xl text-base text-[#777096] sm:text-[18px]">{t.faq.description}</p>
        </div>

        <Card className="rounded-[24px] border border-[#E6DCF8] bg-[#F8F5FF] p-4 shadow-[0_8px_20px_rgba(110,75,206,0.1)] sm:p-5">
          <CardContent className="space-y-1 p-0">
          {t.faq.items.map((faq, i) => (
            <div key={faq.q} className="rounded-2xl border border-[#E5DBF8] bg-[#F7F3FF]">
              <button
                type="button"
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-[#F6F1FF] sm:px-7"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="text-[22px] font-bold text-[#14131D]">{faq.q}</span>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#9F88EC] bg-[#F7F3FF] text-[26px] font-bold leading-none text-[#6A4FDD]">
                  {open === i ? '-' : '+'}
                </span>
              </button>
              {open === i && (
                <div className="px-5 pb-5 sm:px-7">
                  <p className="text-[15px] leading-7 text-[#4D4A69]">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

