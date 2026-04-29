'use client'

import Link from "next/link"
import { AppButton } from '@/components/shared/AppButton'
import { useLanguage } from '@/contexts/LanguageContext'

interface Props {
  visible?: boolean;
}

export default function CTAFonctionnalites({ visible = true }: Props) {
  const { t } = useLanguage()
  const cta = t.ctaFonctionnalites

  return (
    <div style={{ padding: "0 32px 96px", background: "#F8F5FF" }}>
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <div
          className={visible ? "fu" : ""}
          style={{
            animationDelay: "0.5s",
            marginTop: 44,
            borderRadius: 16,
            background: "#fff",
            padding: "32px 36px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
            flexWrap: "wrap",
            color: "#111827",
            position: "relative",
            overflow: "hidden",
            boxShadow: "0 20px 60px rgba(139,92,246,0.12)",
          }}
        >
          <div>
            <h3 style={{ margin: "0 0 6px", fontSize: 19, fontWeight: 800, letterSpacing: "-0.02em" }}>
              {cta.question}
            </h3>
            <p style={{ margin: 0, fontSize: 14, color: "#5f7190" }}>
              {cta.subtext}
            </p>
          </div>

          <AppButton asChild size="md" className="shrink-0">
            <Link href="/contact">{cta.contact}</Link>
          </AppButton>
        </div>
      </div>
    </div>
  )
}
