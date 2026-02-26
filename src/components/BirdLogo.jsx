import React from 'react'

export default function BirdLogo({ width = 48, height = 48 }) {
  return (
    <svg width={width} height={height} viewBox="0 0 100 100" aria-label="Bird logo" role="img">
      <defs>
        <linearGradient id="birdG" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#ff6b6b" />
          <stop offset="1" stopColor="#e53935" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="42" fill="url(#birdG)" />
      <path d="M28,60 C40,40 60,40 72,52 C58,50 44,54 28,60 Z" fill="#fff" opacity="0.95"/>
      <circle cx="38" cy="44" r="5" fill="#111" />
      <circle cx="60" cy="44" r="5" fill="#111" />
    </svg>
  )
}
