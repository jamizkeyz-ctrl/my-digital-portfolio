import { ImageResponse } from 'next/og';

// Social preview image (shown when the site is shared on LinkedIn, WhatsApp, X, etc.)
export const alt = 'James — Full-Stack Developer, FlowStack Digital Labs';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px 96px',
          background: '#0b1220',
          color: '#ffffff',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <svg width="96" height="96" viewBox="0 0 64 64">
            <rect width="64" height="64" rx="16" fill="#1b2540" />
            <path d="M15 23.5c4.6 0 6.1-7.5 10.7-7.5s6.1 7.5 10.6 7.5 6.1-7.5 10.7-7.5" fill="none" stroke="#4f7cff" strokeWidth="5.4" strokeLinecap="round" />
            <path d="M15 33.5h32" stroke="#ffffff" strokeWidth="5.4" strokeLinecap="round" />
            <path d="M15 44.5h22" stroke="#ffffff" strokeWidth="5.4" strokeLinecap="round" opacity="0.55" />
          </svg>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 44, fontWeight: 800 }}>FlowStack</div>
            <div style={{ fontSize: 20, letterSpacing: 6, color: '#8ea8ff' }}>DIGITAL LABS</div>
          </div>
        </div>
        <div style={{ fontSize: 76, fontWeight: 800, marginTop: 56, lineHeight: 1.05 }}>James — Full-Stack Developer</div>
        <div style={{ fontSize: 32, color: '#c4cbd6', marginTop: 24 }}>
          Web apps, POS systems &amp; SaaS · Next.js · React · Supabase · Paystack
        </div>
      </div>
    ),
    size
  );
}
