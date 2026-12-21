import { ImageResponse } from 'next/og'
 
export const size = {
  width: 32,
  height: 32,
}
export const contentType = 'image/png'
 
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 18,
          background: '#0d0d0d',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#c9a752',
          borderRadius: '50%',
          fontWeight: 'bold',
          border: '2px solid #c9a752',
        }}
      >
        SS
      </div>
    ),
    { ...size }
  )
}
