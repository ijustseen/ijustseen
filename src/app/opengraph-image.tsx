import { ImageResponse } from 'next/og';
import Monogram from '@/components/Monogram';
import { brand } from '@/lib/brand-icon';
import { availability, location, person, seo, siteUrl } from '@/content/site';

export const alt = seo.title;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        ...size,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 72,
        backgroundColor: brand.ink,
        backgroundImage: 'radial-gradient(circle at 84% 50%, #3d5121, #182010 30%, #090a08 68%)',
        color: brand.cream,
        fontSize: 26,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <Monogram width={56} color={brand.signal} />
        {new URL(siteUrl).host}
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          lineHeight: 1,
          fontSize: 98,
          fontWeight: 700,
          letterSpacing: -5,
        }}
      >
        <div>{person.firstName}</div>
        <div style={{ display: 'flex' }}>
          {person.lastName}
          <span style={{ color: brand.signal }}>.</span>
        </div>
        <div style={{ color: brand.signal, fontSize: 40, marginTop: 24, letterSpacing: -1 }}>
          {person.role}
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', color: brand.dim, gap: 14 }}>
        <div style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: brand.signal }} />
        {availability.status} · {location} · BSc Artificial Intelligence at JKU
      </div>
      <div
        style={{
          position: 'absolute',
          right: 78,
          top: 158,
          display: 'flex',
          width: 315,
          height: 315,
          borderRadius: 160,
          border: '1px solid #90a461',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#19220f',
        }}
      >
        <Monogram width={160} color={brand.signal} />
        <div
          style={{
            position: 'absolute',
            width: 480,
            height: 205,
            borderRadius: '50%',
            border: '2px solid #d5f29a',
            transform: 'rotate(-24deg)',
          }}
        />
      </div>
    </div>,
    size
  );
}
