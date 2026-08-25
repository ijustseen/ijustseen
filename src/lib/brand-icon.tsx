import { ImageResponse } from 'next/og';

export const brand = {
  ink: '#090a08',
  cream: '#f3f0e7',
  signal: '#c8ff3d',
  dim: '#9b978c',
} as const;

export function renderBrandIcon(size: number, options?: { padded?: boolean }) {
  const padded = options?.padded ?? false;
  const markSize = padded ? Math.round(size * 0.72) : size;
  const fontSize = markSize <= 32 ? Math.round(markSize * 0.38) : Math.round(markSize * 0.42);
  const radius = Math.round(markSize * 0.22);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: padded ? brand.ink : brand.cream,
        }}
      >
        <div
          style={{
            width: markSize,
            height: markSize,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: brand.cream,
            borderRadius: radius,
            color: brand.ink,
            fontSize,
            fontWeight: 700,
            letterSpacing: markSize <= 32 ? -1 : Math.round(markSize * -0.04),
            fontFamily: 'ui-sans-serif, system-ui, sans-serif',
          }}
        >
          AE
        </div>
      </div>
    ),
    { width: size, height: size },
  );
}

