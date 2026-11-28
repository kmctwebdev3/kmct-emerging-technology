  'use client'

import React, { useEffect } from 'react'
import Link from 'next/link'
import Logo from '@/admin/components/Logo/Logo'
import { FiAlertTriangle, FiRefreshCw, FiHome } from 'react-icons/fi'

interface ErrorPageProps {
  error: Error & { digest?: string }
  reset: () => void
}

/**
 * Public 500 Server Error Boundary Component
 * Catches unexpected server/database runtime exceptions.
 * Displays a safe, non-sensitive error page to end users without exposing stack traces or secrets.
 */
export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    // Log sanitized error details for server/client diagnostics
    console.error('[Application Error Boundary]', {
      name: error.name,
      message: error.message,
      digest: error.digest,
    })
  }, [error])

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans flex flex-col justify-between text-slate-800 dark:text-slate-200">
      {/* Header */}
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Logo />
          <span className="text-xs font-bold tracking-wider uppercase bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 px-3 py-1 rounded-full border border-amber-200 dark:border-amber-800">
            500 — Server Error
          </span>
        </div>
      </header>

      {/* Error Card */}
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-10 max-w-lg w-full text-center shadow-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 to-red-500"></div>

          <div className="w-16 h-16 rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 inline-flex items-center justify-center text-2xl mx-auto mb-6 shadow-inner">
            <FiAlertTriangle />
          </div>

          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-3 tracking-tight">
            Something Went Wrong
          </h1>

          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 mb-8">
            An unexpected error occurred while processing your request. Our technical team has been notified. Please try again or return home.
          </p>

          <div className="flex items-center justify-center flex-wrap gap-3">
            <button
              onClick={() => reset()}
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-900 rounded-full text-sm font-semibold transition-all shadow-md hover:-translate-y-0.5"
            >
              <FiRefreshCw />
              <span>Try Again</span>
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-full text-sm font-semibold transition-all"
            >
              <FiHome />
              <span>Return Home</span>
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-4 text-center text-xs text-slate-500">
        <p>&copy; {new Date().getFullYear()} KI2C Foundation. All rights reserved.</p>
      </footer>
    </div>
  )
}
