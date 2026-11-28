'use client'

import { useState, useEffect } from 'react'
import { FiShare2, FiCopy, FiCheck } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'

interface ShareProps {
  title?: string
  text?: string
  label?: string
}

export function ShareArticle({ title = '', text = '', label = 'Share Article' }: ShareProps) {
  const [currentUrl, setCurrentUrl] = useState('')
  const [showToast, setShowToast] = useState(false)

  useEffect(() => {
    setCurrentUrl(window.location.href)
  }, [])

  const encodedUrl = encodeURIComponent(currentUrl)
  const encodedTitle = title ? encodeURIComponent(title) : ''
  const whatsappText = title ? `${encodedTitle}%20${encodedUrl}` : encodedUrl

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: title,
          text: text,
          url: currentUrl,
        })
      } catch (err) {
        console.error('Error sharing', err)
      }
    } else {
      handleCopy()
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(currentUrl)
    setShowToast(true)
    setTimeout(() => {
      setShowToast(false)
    }, 2500) // Hide after 2.5 seconds
  }

  const openPopup = (url: string) => {
    window.open(url, '_blank', 'width=600,height=600,scrollbars=yes')
  }

  if (!currentUrl) return null // Don't render until client-side hydration prevents layout shift

  return (
    <div className="mb-8">
      <h3 className="text-xs font-bold text-muted tracking-wider uppercase mb-4">
        {label}
      </h3>
      <div className="flex flex-wrap items-center gap-3">
        {/* Native Share */}
        <button
          onClick={handleNativeShare}
          className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-muted hover:bg-gray-50 hover:text-brand-primary transition-colors cursor-pointer"
          aria-label="Share via device"
          title="Share"
        >
          <FiShare2 className="text-sm" />
        </button>

        {/* Copy Link */}
        <button
          onClick={handleCopy}
          className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-muted hover:bg-gray-50 hover:text-brand-primary transition-colors cursor-pointer"
          aria-label="Copy Link"
          title="Copy Link"
        >
          <FiCopy className="text-sm" />
        </button>

        {/* WhatsApp */}
        <button
          onClick={() => openPopup(`https://wa.me/?text=${whatsappText}`)}
          className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-muted hover:bg-gray-50 hover:text-[#25D366] transition-colors cursor-pointer"
          aria-label="Share on WhatsApp"
          title="Share on WhatsApp"
        >
          <FaWhatsapp className="text-sm" />
        </button>
      </div>

      {/* Custom Animated Toast */}
      <div
        className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-100 bg-brand-gradient text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 transition-all duration-400 ease-out pointer-events-none ${showToast ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
      >
        <div className="w-6 h-6 rounded-full bg-primary-light flex items-center justify-center">
          <FiCheck className="text-green-700 text-sm" />
        </div>
        <span className="text-sm font-medium tracking-wide">Link copied to clipboard</span>
      </div>
    </div>
  )
}
