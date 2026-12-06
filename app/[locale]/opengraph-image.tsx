import { ImageResponse } from 'next/og';
import { dictionary } from '@/i18n';
import { isLocale } from '@/i18n/routes';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const { pages } = dictionary(isLocale(locale) ? locale : 'nl');
  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 30,
        width: '100%',
        height: '100%',
        background: '#192f29',
        color: '#f8f6ef',
        padding: '80px 90px',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 22,
          fontSize: 43,
          fontWeight: 700,
        }}
      >
        <svg width="62" height="62" viewBox="0 0 64 64" fill="none">
          <path
            d="M15 49V27L32 14l17 13v22H38V36H26v13H15Z"
            stroke="#f8f6ef"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path d="M26 28h12M32 23v10" stroke="#edab8b" strokeWidth="2.5" />
        </svg>
        Huurbaken
      </div>
      <div style={{ width: '100%', height: 2, background: '#edab8b' }} />
      <div
        style={{
          display: 'flex',
          maxWidth: 920,
          fontSize: 100,
          lineHeight: 1.05,
          letterSpacing: '-.06em',
        }}
      >
        {pages.home.title}
      </div>
      <div style={{ fontSize: 27, color: '#dee8dd' }}>{pages.home.kicker}</div>
    </div>,
    size,
  );
}
