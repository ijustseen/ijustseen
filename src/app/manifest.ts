import type { MetadataRoute } from 'next';
import { seo } from '@/content/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: seo.title,
    short_name: 'AE',
    description: seo.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#090a08',
    theme_color: '#090a08',
    icons: [
      {
        src: '/icon.svg',
        type: 'image/svg+xml',
        sizes: 'any',
        purpose: 'any',
      },
      {
        src: '/icon',
        type: 'image/png',
        sizes: '512x512',
        purpose: 'maskable',
      },
      {
        src: '/apple-icon',
        type: 'image/png',
        sizes: '180x180',
        purpose: 'any',
      },
    ],
  };
}
