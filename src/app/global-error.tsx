'use client'

import React, { useEffect } from 'react'
import './(frontend)/styles.css'


interface GlobalErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

/**
 * Root Global Error Boundary Component
 * Catches unhandled critical failures that occur in the root layout.
 * Encloses its own <html> and <body> elements per Next.js requirements.
 */
export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error('[Global Error Boundary]', {
      name: error.name,
      message: error.message,
      digest: error.digest,
    })
  }, [error])

  return (
    <html lang="en">
      <body className="bg-slate-900 text-white font-sans min-h-screen flex items-center justify-center p-6">
        <div className="bg-slate-800 border border-slate-700 rounded-3xl p-10 max-w-md w-full text-center shadow-2xl">
          <h1 className="text-2xl font-bold mb-3 text-red-400">Critical System Error</h1>
          <p className="text-sm text-slate-300 mb-6">
            A critical system error occurred. Please refresh the page or try again later.
          </p>
          <button
            onClick={() => reset()}
            className="px-6 py-2.5 bg-white text-slate-900 hover:bg-slate-100 rounded-full text-sm font-semibold transition-all shadow-md"
          >
            Refresh Application
          </button>
        </div>
      </body>
    </html>
  )
}
