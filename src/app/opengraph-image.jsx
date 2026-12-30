import { ImageResponse } from 'next/og';

export const alt = 'PickTutor. Find a tutor and book a time that suits you.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const times = ['9:00 am', '10:30 am', '3:00 pm', '4:30 pm', '6:00 pm', '7:30 pm'];

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 80, background: '#ffcb2e', color: '#16163a' }}>
        <div style={{ display: 'flex', flexDirection: 'column', width: 580 }}>
          <div style={{ display: 'flex', alignItems: 'center', fontSize: 40 }}>
            <svg viewBox="0 0 32 32" width="64" height="64" style={{ marginRight: 18 }}>
              <rect x="2" y="2" width="12" height="12" rx="3.5" fill="#16163a" />
              <rect x="17" y="2" width="13" height="12" rx="3.5" fill="#16163a" opacity="0.35" />
              <rect x="2" y="17" width="12" height="13" rx="3.5" fill="#16163a" opacity="0.35" />
              <rect x="15.5" y="15.5" width="16" height="16" rx="4.5" fill="#fff" />
              <path d="m19.6 23.8 2.9 2.9 5-5.8" fill="none" stroke="#16163a" stroke-width="2.6" />
            </svg>
            PickTutor
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', marginTop: 44, fontSize: 80, lineHeight: 1.08, letterSpacing: -2 }}>
            <span>Find a tutor.</span>
            <span>Pick a time.</span>
            <span>Start learning.</span>
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', width: 380, padding: 26, borderRadius: 32, background: '#fff', border: '2px solid #fff' }}>
          {times.map((time) => (
            <div key={time} style={{ display: 'flex', width: 148, height: 84, margin: 7, alignItems: 'center', justifyContent: 'center', borderRadius: 16, fontSize: 28, ...(time === '4:30 pm' ? { background: '#2b3fd6', color: '#fff' } : { border: '2px solid #c9c9da' }) }}>{time}</div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
