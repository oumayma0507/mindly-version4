export const GLOBAL_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

  .fu { opacity:0; transform:translateY(24px); animation:fuA .65s cubic-bezier(.22,.68,0,1.2) forwards }
  @keyframes fuA { to { opacity:1; transform:none } }

  .pi { opacity:0; transform:scale(.92); animation:piA .45s cubic-bezier(.34,1.56,.64,1) forwards }
  @keyframes piA { to { opacity:1; transform:scale(1) } }

  .actor-tab { transition:all .25s cubic-bezier(.34,1.2,.64,1); cursor:pointer; border:none }
  .actor-tab:hover { transform:translateY(-4px) }

  .feat-card { transition:transform .3s cubic-bezier(.34,1.4,.64,1), box-shadow .3s, border-color .3s; cursor:default }
  .feat-card:hover { transform:translateY(-7px) scale(1.012); box-shadow:0 24px 60px rgba(139,92,246,0.14) }

  .step-item { transition:background .2s, transform .2s }
  .step-item:hover { background:rgba(192,132,252,0.1) !important; transform:translateX(4px) }

  .faq-row { cursor:pointer; border:none; background:none; width:100%; text-align:left; transition:background .2s }
  .faq-row:hover { background:#b793e6 }

  .faq-body { max-height:0; overflow:hidden; opacity:0; transition:max-height .38s ease, opacity .3s }
  .faq-body.open { max-height:200px; opacity:1 }

  .task-chip { transition:transform .18s }
  .task-chip:hover { transform:scale(1.04) }

  .pulse { animation:pA 2s ease-in-out infinite }
  @keyframes pA { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(.8)} }

  .urgent-glow { animation:ug 2.5s ease-in-out infinite }
  @keyframes ug {
    0%,100% { box-shadow:0 0 0 0 rgba(192,132,252,.35) }
    50%      { box-shadow:0 0 0 7px rgba(192,132,252,0) }
  }

  .pbar {
    animation:pb 1.2s cubic-bezier(.4,0,.2,1) .4s both;
    transform-origin:left;
    transform:scaleX(0);
  }
  @keyframes pb { to { transform:scaleX(1) } }

  .cta-btn { transition:transform .2s, box-shadow .2s }
  .cta-btn:hover { transform:translateY(-2px); box-shadow:0 18px 44px rgba(139,92,246,.38) !important }
`