import { HeroContact }       from '@/components/contact/HeroContact'
import { InfosContact }      from '@/components/contact/InfosContact'
import { FormulaireContact } from '@/components/contact/FormulaireContact'

export const dynamic = 'force-static'

export default function PageContact() {
  return (
    <div style={{ padding: "8px 0 26px", fontFamily: "var(--font-zain), sans-serif", background: "#F8F5FF" }}>
      <section style={{
        maxWidth: 1240,
        margin: "0 auto",
        background: "#F8F5FF",
        borderRadius: 28,
        border: "1px solid #e9defb",
        padding: "26px clamp(14px,3vw,34px) 34px",
        position: "relative",
      }}>
        <button
          aria-label="Plus d'options"
          style={{
            position: "absolute",
            right: 10,
            top: 10,
            width: 28,
            height: 28,
            borderRadius: 8,
            border: "none",
            background: "#F8F5FF",
            color: "#b772d5",
            fontSize: 18,
            lineHeight: 1,
            cursor: "default",
          }}
        >
          ...
        </button>

        <HeroContact />

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
          gap: 18,
          alignItems: "start",
        }}>
          <InfosContact />
          <FormulaireContact />
        </div>
      </section>
    </div>
  )
}
