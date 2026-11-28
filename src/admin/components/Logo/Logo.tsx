'use client'

import React from 'react'

export const Logo: React.FC = () => {
  return (
    <div className="ki2c-admin-logo">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 320 64"
        fill="none"
        className="ki2c-logo-svg"
        aria-label="KI2C Innovation Center Logo"
      >
        <defs>
          <linearGradient id="ki2c-logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1A1D1F" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
          <linearGradient id="ki2c-logo-accent" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
        </defs>
        {/* Emblem Mark */}
        <g transform="translate(4, 4)">
          <rect x="0" y="0" width="56" height="56" rx="16" fill="url(#ki2c-logo-grad)" />
          <path d="M18 16V40M18 28L34 16M18 28L34 40" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="34" cy="16" r="3" fill="#10B981"/>
          <circle cx="34" cy="40" r="3" fill="#10B981"/>
        </g>
        {/* Brand Text */}
        <text x="76" y="37" fontFamily="Inter, system-ui, sans-serif" fontSize="26" fontWeight="800" letterSpacing="-0.5" fill="currentColor">
          KI2C
        </text>
        <text x="144" y="37" fontFamily="Inter, system-ui, sans-serif" fontSize="20" fontWeight="400" fill="url(#ki2c-logo-accent)">
          CMS
        </text>
        <text x="76" y="52" fontFamily="Inter, system-ui, sans-serif" fontSize="10" fontWeight="600" letterSpacing="1.5" fill="currentColor" opacity="0.65">
          INNOVATION &amp; INCUBATION CENTER
        </text>
      </svg>
    </div>
  )
}

export default Logo
