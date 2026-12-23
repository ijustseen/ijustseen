import { ImageResponse } from 'next/og';
import Monogram from '@/components/Monogram';

export const brand = {
  ink: '#090a08',
  cream: '#f6f6f0',
  signal: '#c8ff3d',
  dim: '#b5baad',
} as const;

export function renderBrandIcon(size: number, options?: { padded?: boolean }) {
  const width = Math.round(size * (options?.padded ? 0.68 : 0.8));
  return new ImageResponse(
    <div
      style={{
        width: size,
        height: size,
        background: brand.ink,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Monogram width={width} color={brand.signal} />
    </div>,
    { width: size, height: size }
  );
}
