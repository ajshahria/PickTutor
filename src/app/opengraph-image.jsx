import { ImageResponse } from 'next/og';

export const alt = 'MediQueue. Find a tutor and book a time that suits you.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const times = ['9:00 am', '10:30 am', '3:00 pm', '4:30 pm', '6:00 pm', '7:30 pm'];

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 80, background: '#fcf8f0', color: '#17211c' }}>
        <div style={{ display: 'flex', flexDirection: 'column', width: 580 }}>
          <div style={{ display: 'flex', alignItems: 'center', fontSize: 40 }}>
            <svg viewBox="0 0 32 32" width="64" height="64" style={{ marginRight: 18 }}>
              <rect width="32" height="32" rx="9" fill="#1d5a42" />
              <circle cx="9" cy="20" r="2.6" fill="#fff" opacity="0.45" />
              <circle cx="15.5" cy="17" r="3" fill="#fff" opacity="0.75" />
              <circle cx="23" cy="12.5" r="3.8" fill="#c5402a" />
            </svg>
            MediQueue
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', marginTop: 44, fontSize: 80, lineHeight: 1.08, letterSpacing: -2 }}>
            <span>Find a tutor.</span>
            <span>Pick a time.</span>
            <span>Start learning.</span>
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', width: 380, padding: 26, borderRadius: 32, background: '#fff', border: '2px solid #e6dfd0' }}>
          {times.map((time) => (
            <div key={time} style={{ display: 'flex', width: 148, height: 84, margin: 7, alignItems: 'center', justifyContent: 'center', borderRadius: 16, fontSize: 28, ...(time === '4:30 pm' ? { background: '#1d5a42', color: '#fff' } : { border: '2px solid #b9b3a5' }) }}>{time}</div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
