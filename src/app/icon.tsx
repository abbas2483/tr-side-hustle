import { ImageResponse } from 'next/og'

export const size = { width: 512, height: 512 }
export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0f172a',
          color: '#10b981',
          fontSize: 180,
          fontWeight: 800,
          letterSpacing: -6,
        }}
      >
        A
      </div>
    ),
    {
      ...size,
    }
  )
} 