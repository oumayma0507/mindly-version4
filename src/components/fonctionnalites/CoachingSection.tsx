import { Bot, Lock, MessageCircle, UserRound } from 'lucide-react'
import { AppBadge } from '@/components/shared/AppBadge'

interface Props {
  visible: boolean
}

const FAMILY_BADGE_CLASS = 'border-[#CDBBF3] bg-[#F7F4FF] text-[#6549D8] tracking-[0.09em] font-semibold'

const COACHING_POINTS = [
  {
    Icon: Bot,
    title: 'Smart Coach IA',
    desc: "Disponible 24h/24, le coach IA s'adapte à ton état émotionnel en temps réel grâce à une analyse continue de tes messages.",
    tag: 'Toujours disponible',
    color: '#b793e6',
    light: '#b793e6',
    border: '#b793e6',
    grad: 'linear-gradient(135deg, #b793e6, #b793e6)',
  },
  {
    Icon: UserRound,
    title: 'Coach humain certifié',
    desc: "Prends rendez-vous avec un vrai coach pour un accompagnement approfondi, des exercices personnalisés et un suivi sur la durée.",
    tag: 'Sur rendez-vous',
    color: '#b793e6',
    light: '#b793e6',
    border: '#b793e6',
    grad: 'linear-gradient(135deg, #b793e6, #b793e6)',
  },
  {
    Icon: Lock,
    title: '100% confidentiel',
    desc: "Tous tes échanges sont chiffrés de bout en bout. Aucune donnée n'est partagée sans ton accord explicite.",
    tag: '100% Confidentiel',
    color: '#b793e6',
    light: '#b793e6',
    border: '#b793e6',
    grad: 'linear-gradient(135deg, #b793e6, #e879f9)',
  },
]

export default function CoachingSection({ visible }: Props) {
  return (
    <div
      style={{
        background: 'linear-gradient(180deg, #fff 0%, #f0e5fa 100%)',
        borderTop: '1px solid #b793e6',
        padding: '80px 32px',
      }}
    >
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <AppBadge
            variant="outline"
            size="sm"
            radius="pill"
            casing="upper"
            icon={<MessageCircle className="h-3.5 w-3.5 text-[#5b3fe6]" />}
            className={`${FAMILY_BADGE_CLASS} ${visible ? 'pi' : ''}`}
            style={{
              animationDelay: '0s',
              marginBottom: 18,
            }}
          >
            Coaching
          </AppBadge>

          <h2
            data-font-jakarta-light="true"
            className={visible ? 'fu' : ''}
            style={{
              animationDelay: '0.1s',
              fontFamily: 'var(--font-jakarta), sans-serif',
              fontSize: 'clamp(26px,3.5vw,44px)',
              fontWeight: 300,
              letterSpacing: '-0.03em',
              margin: '0 0 14px',
              color: '#2F2950',
            }}
          >
            Un coach à chaque étape,{' '}
            <span
              style={{
                color: '#2F2950',
              }}
            >
              humain ou IA
            </span>
          </h2>

          <p
            className={visible ? 'fu' : ''}
            style={{
              animationDelay: '0.2s',
              fontSize: 15.5,
              color: '#64748b',
              maxWidth: 500,
              margin: '0 auto',
              lineHeight: 1.75,
            }}
          >
            Mindly te connecte au bon soutien, au bon moment — disponible en continu ou sur rendez-vous, selon ton besoin.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))',
            gap: 20,
          }}
        >
          {COACHING_POINTS.map((item, i) => (
            <div
              key={i}
              className={`feat-card ${visible ? 'fu' : ''}`}
              style={{
                animationDelay: `${0.1 + i * 0.12}s`,
                borderRadius: 12,
                border: `1.5px solid ${item.border}`,
                background: '#fff',
                padding: '32px 28px',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 3,
                  background: item.grad,
                  borderRadius: '26px 26px 0 0',
                }}
              />

              <div
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: 18,
                  background: item.grad,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: `0 10px 28px ${item.color}44`,
                  marginBottom: 20,
                  marginTop: 8,
                }}
              >
                <item.Icon className="h-6 w-6 text-white" />
              </div>

              <h3
                style={{
                  margin: '0 0 10px',
                  fontSize: 17,
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  color: '#b793e6',
                }}
              >
                {item.title}
              </h3>

              <p className="font-[family-name:var(--font-body)]" style={{ margin: '0 0 20px', fontSize: 16.5, color: '#5F5798', lineHeight: 1.9 }}>
                {item.desc}
              </p>

              <AppBadge
                variant="outline"
                radius="pill"
                size="sm"
                casing="upper"
                className={FAMILY_BADGE_CLASS}
              >
                {item.tag}
              </AppBadge>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
