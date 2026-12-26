import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Weltudy — Study in China Admissions',
    short_name: 'Weltudy',
    description:
      'Chinese university admissions, scholarship advisory, and student visa guidance for Nigerian and African applicants.',
    start_url: '/',
    display: 'standalone',
    background_color: '#091836',
    theme_color: '#091836',
    icons: [
      {
        src: '/images/ilp-study-icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/images/ilp-study-icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/images/ilp-study-icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}

