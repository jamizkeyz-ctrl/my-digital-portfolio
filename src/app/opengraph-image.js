import { ImageResponse } from 'next/og';

// Auto-generated social preview image (shown when the site is shared on LinkedIn, WhatsApp, X, etc.)
export const alt = 'James — Full-Stack Software Developer';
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
          padding: '80px',
          background: '#020617',
          color: '#f1f5f9',
        }}
      >
        <div style={{ fontSize: 36, color: '#2dd4bf', fontFamily: 'monospace' }}>&lt;James.Dev /&gt;</div>
        <div style={{ fontSize: 72, fontWeight: 800, marginTop: 24, lineHeight: 1.1 }}>
          Full-Stack Software Developer
        </div>
        <div style={{ fontSize: 32, color: '#94a3b8', marginTop: 24 }}>
          Next.js · React · Node.js · Supabase · Paystack
        </div>
      </div>
    ),
    size
  );
}
