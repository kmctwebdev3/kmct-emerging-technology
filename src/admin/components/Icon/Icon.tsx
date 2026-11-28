'use client'

import React from 'react'

export const Icon: React.FC = () => {
  return (
    <div className="ki2c-admin-icon">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        fill="none"
        className="ki2c-icon-svg"
        aria-label="KI2C Mark"
      >
        <defs>
          <linearGradient id="ki2c-icon-comp-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1A1D1F" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="64" height="64" rx="16" fill="url(#ki2c-icon-comp-grad)" />
        <path d="M20 18V46M20 32L38 18M20 32L38 46" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="38" cy="18" r="3.5" fill="#10B981"/>
        <circle cx="38" cy="46" r="3.5" fill="#10B981"/>
      </svg>
    </div>
  )
}

export default Icon
