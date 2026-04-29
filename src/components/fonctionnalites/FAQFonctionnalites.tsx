'use client'
import { useState } from "react"
import { FAQ } from "./data"
interface Props {
  visible: boolean;
}

export default function FAQFonctionnalites({ visible }: Props) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div
      style={{
        background:
          "radial-gradient(ellipse 100% 70% at 50% 100%, #b793e6 0%, #b793e6 35%, #fff 70%)",
        borderTop: "1px solid #b793e6",
        padding: "80px 32px 64px",
      }}
    >
      <div style={{ maxWidth: 760, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <p
            className={visible ? "fu" : ""}
            style={{
              animationDelay: "0s",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#b793e6",
              marginBottom: 10,
            }}
          >
            Questions fréquentes
          </p>
          <h2
            data-font-jakarta-light="true"
            className={visible ? "fu" : ""}
            style={{
              animationDelay: "0.1s",
              fontFamily: "var(--font-jakarta), sans-serif",
              fontSize: "clamp(26px,3.5vw,42px)",
              fontWeight: 300,
              letterSpacing: "-0.03em",
              margin: 0,
              color: "#2F2950",
            }}
          >
            Vous avez des questions ?
          </h2>
        </div>

        {/* Accordion */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {FAQ.map((item, i) => (
            <div
              key={i}
              className={visible ? "fu" : ""}
              style={{
                animationDelay: `${0.05 + i * 0.07}s`,
                borderRadius: 20,
                border: openFaq === i ? "1.5px solid #b793e6" : "1.5px solid #b793e6",
                background: openFaq === i ? "#b793e6" : "#fff",
                overflow: "hidden",
                transition: "border-color .25s, background .25s",
              }}
            >
              <button
                className="faq-row"
                style={{ padding: "18px 22px", borderRadius: 20 }}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 16,
                  }}
                >
                  <span style={{ fontSize: 14, fontWeight: 700, color: "#b793e6", lineHeight: 1.45 }}>
                    {item.q}
                  </span>
                  <span
                    style={{
                      flexShrink: 0,
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      background:
                        openFaq === i
                          ? "linear-gradient(135deg,#b793e6,#b793e6)"
                          : "#b793e6",
                      color: openFaq === i ? "#fff" : "#b793e6",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 18,
                      fontWeight: 700,
                      transition: "background .25s, transform .25s",
                      transform: openFaq === i ? "rotate(45deg)" : "none",
                    }}
                  >
                    +
                  </span>
                </div>
              </button>

              <div className={`faq-body ${openFaq === i ? "open" : ""}`}>
                <div style={{ padding: "0 22px 20px" }}>
                  <div
                    style={{
                      borderRadius: 14,
                      background: "linear-gradient(135deg,#b793e6,#b793e6)",
                      padding: "14px 18px",
                    }}
                  >
                    <p style={{ margin: 0, fontSize: 13.5, color: "#b793e6", lineHeight: 1.75 }}>
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
