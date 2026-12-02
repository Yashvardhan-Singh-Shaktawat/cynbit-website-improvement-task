import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Cynbit Technologies — AI Automation & Software Solutions'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: 'linear-gradient(135deg, #F5F9FA 0%, #E1EEF0 100%)',
          color: '#111A1C',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              padding: '10px 22px',
              borderRadius: '9999px',
              background: '#FDDDB0',
              color: '#064E58',
              fontSize: '18px',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            CYNBIT TECHNOLOGIES
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              fontSize: '64px',
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              color: '#064E58',
            }}
          >
            Architecting the future with AI automation.
          </div>
          <div
            style={{
              fontSize: '28px',
              color: '#3A4A4D',
              maxWidth: '900px',
              lineHeight: 1.4,
            }}
          >
            Autonomous AI agents, enterprise software platforms, and cloud systems from Jaipur, India.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '2px solid #A8CFD4',
            paddingTop: '24px',
            fontSize: '20px',
            color: '#064E58',
            fontWeight: 700,
          }}
        >
          <span>cynbit.in</span>
          <span>AI Automation • Software Dev • Cloud • BitElevate</span>
        </div>
      </div>
    ),
    { ...size }
  )
}

