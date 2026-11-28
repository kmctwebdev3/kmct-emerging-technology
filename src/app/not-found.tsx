import React from 'react'
import Link from 'next/link'
import Logo from '@/admin/components/Logo/Logo'
import { FiHome, FiSearch } from 'react-icons/fi'
import './(frontend)/styles.css'

/**
 * Root Application 404 Not Found Page Component
 * Upgraded to match KMCT KIIC production theme
 */
export default function NotFound() {
  return (
    <div className="min-h-screen bg-white font-plus-jakarta flex flex-col justify-between text-dark relative overflow-hidden">

      {/* Decorative Brand Gradient Background Elements */}
      <div className="absolute top-0 left-0 w-full h-2 bg-primary" />
      <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-primary opacity-5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-secondary opacity-5 blur-[100px] pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 px-8 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Logo />
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex items-center justify-center p-6">
        <div className="max-w-2xl w-full text-center">

          <h1 className="text-[8rem] md:text-[10rem] font-extrabold text-gradient leading-none tracking-tighter mb-4 drop-shadow-sm">
            404
          </h1>

          <h2 className="text-2xl md:text-4xl font-bold text-primary mb-4">
            Page Not Found
          </h2>

          <p className="text-base md:text-lg text-muted mb-10 max-w-lg mx-auto leading-relaxed">
            Oops! It looks like the page you are looking for has been moved, deleted, or simply doesn&apos;t exist. Let&apos;s get you back on track.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary hover:bg-secondary text-white rounded-full font-semibold transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
              <FiHome className="w-5 h-5" />
              <span>Return to Home Page</span>
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary-light text-primary hover:bg-secondary-light rounded-full font-semibold transition-all border border-secondary-light"
            >
              <FiSearch className="w-5 h-5" />
              <span>Contact Support</span>
            </Link>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-6 text-center text-sm font-medium text-muted">
        <p>&copy; {new Date().getFullYear()} KMCT Innovation & Incubation Centre. All rights reserved.</p>
      </footer>
    </div>
  )
}
