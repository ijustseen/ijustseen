import { ImageResponse } from 'next/og';
import { brand } from '@/lib/brand-icon';
import { availability, person, seo } from '@/content/site';

export const alt = seo.title;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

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
          padding: 72,
          backgroundColor: brand.ink,
          backgroundImage:
            'radial-gradient(circle at 12% -10%, rgba(200, 255, 61, 0.16), transparent 36%), radial-gradient(circle at 92% 88%, rgba(228, 201, 160, 0.1), transparent 32%)',
          color: brand.cream,
          fontFamily: 'ui-sans-serif, system-ui, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 72,
              height: 72,
              borderRadius: 16,
              background: brand.cream,
              color: brand.ink,
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: -1,
            }}
          >
            AE
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '12px 20px',
              borderRadius: 999,
              background: brand.signal,
              color: brand.ink,
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            {availability.status}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              fontSize: 72,
              fontWeight: 700,
              letterSpacing: -3,
              lineHeight: 1.02,
            }}
          >
            {person.name}
          </div>
          <div
            style={{
              display: 'flex',
              marginTop: 16,
              color: '#e4c9a0',
              fontSize: 32,
              fontWeight: 500,
            }}
          >
            {person.role}
          </div>
          <div
            style={{
              display: 'flex',
              marginTop: 12,
              color: brand.dim,
              fontSize: 24,
            }}
          >
            {person.locationNow} → {person.locationNext}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            color: brand.signal,
            fontSize: 22,
            letterSpacing: 0.5,
          }}
        >
          <div style={{ display: 'flex' }}>JKU Linz · BSc Artificial Intelligence</div>
          <div style={{ display: 'flex' }}>ijustseen.vercel.app</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
