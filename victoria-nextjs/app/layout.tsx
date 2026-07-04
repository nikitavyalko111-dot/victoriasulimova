import type { Metadata } from 'next';
import { Playfair_Display, Inter, Manrope } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
});

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-inter',
});

const manrope = Manrope({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-manrope',
});

export const metadata: Metadata = {
  title: 'Victoria Sulimova Studio — премиальный маникюр, педикюр и обучение в Пятигорске',
  description:
    'Victoria Sulimova Studio — премиальный маникюр, педикюр, наращивание ногтей и авторское обучение мастеров в Пятигорске. Стерильность, индивидуальный подход, современные техники.',
  keywords: [
    'маникюр Пятигорск',
    'педикюр Пятигорск',
    'наращивание ногтей',
    'обучение маникюру',
    'Victoria Sulimova Studio',
  ],
  openGraph: {
    title: 'Victoria Sulimova Studio — премиальный маникюр и обучение в Пятигорске',
    description: 'Идеальный маникюр начинается здесь. Премиальный маникюр, педикюр и авторское обучение мастеров.',
    type: 'website',
    locale: 'ru_RU',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BeautySalon',
    name: 'Victoria Sulimova Studio',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'улица 295-й Стрелковой Дивизии, 17',
      addressLocality: 'Пятигорск',
      addressRegion: 'Ставропольский край',
      addressCountry: 'RU',
    },
    priceRange: '$$$',
    founder: 'Виктория Сулимова',
  };

  return (
    <html lang="ru" className={`${playfair.variable} ${inter.variable} ${manrope.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body bg-white text-ink">{children}</body>
    </html>
  );
}
