'use client'

import React, { useEffect, useState, useId } from 'react'
import { createPortal } from 'react-dom'
import { FiX } from 'react-icons/fi'
import { Button } from './Button'
import { cn } from '@/lib/utils'

export type ModalMaxWidth = 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl'

const maxWidthClasses: Record<ModalMaxWidth, string> = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  '2xl': 'max-w-2xl',
  '3xl': 'max-w-3xl',
  '4xl': 'max-w-4xl',
}

export interface ModalProps {
  isOpen: boolean
  onClose: () => void
  eyebrow?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  children: React.ReactNode
  maxWidth?: ModalMaxWidth
  className?: string
  contentClassName?: string
  showCloseButton?: boolean
  closeOnBackdropClick?: boolean
  closeOnEscape?: boolean
}

/**
 * Reusable Accessible Modal Component.
 * - Renders into document.body via Portal to prevent parent overflow clipping.
 * - Automatic background scroll-locking with restoration.
 * - Accessible ARIA attributes and keyboard dismissal (Escape key).
 * - Leverages unified design tokens and Button components.
 */
export function Modal({
  isOpen,
  onClose,
  eyebrow,
  title,
  description,
  children,
  maxWidth = '3xl',
  className,
  contentClassName,
  showCloseButton = true,
  closeOnBackdropClick = true,
  closeOnEscape = true,
}: ModalProps) {
  const [mounted, setMounted] = useState(false)
  const titleId = useId()
  const descId = useId()

  useEffect(() => {
    setMounted(true)
  }, [])

  // Lock body scroll and listen for Escape key
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (closeOnEscape && e.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = originalOverflow
    }
  }, [isOpen, onClose, closeOnEscape])

  if (!mounted || !isOpen) return null

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (closeOnBackdropClick && e.target === e.currentTarget) {
      onClose()
    }
  }

  const modalContent = (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? titleId : undefined}
      aria-describedby={description ? descId : undefined}
      onClick={handleBackdropClick}
      className={cn(
        'fixed inset-0 z-[80] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200',
        className
      )}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={cn(
          'bg-white rounded-[22px] w-full p-6 sm:p-8 md:p-9 shadow-2xl relative max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200',
          maxWidthClasses[maxWidth],
          contentClassName
        )}
      >
        {/* Modal Header */}
        {(eyebrow || title || description || showCloseButton) && (
          <div className="flex items-start justify-between gap-4">
            <div className="pr-4">
              {eyebrow && (
                <div className="text-xs font-semibold text-primary uppercase tracking-wider flex items-center gap-2">
                  {eyebrow}
                </div>
              )}
              {title && (
                <h2 id={titleId} className="text-2xl sm:text-3xl font-bold text-dark mt-2 tracking-tight">
                  {title}
                </h2>
              )}
              {description && (
                <p id={descId} className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-xl leading-relaxed">
                  {description}
                </p>
              )}
            </div>

            {showCloseButton && (
              <Button
                type="button"
                variant="ghost"
                size="none"
                onClick={onClose}
                aria-label="Close dialog"
                className="p-1.5 text-neutral-400 hover:text-dark rounded-full hover:bg-neutral-100 transition-colors shrink-0 cursor-pointer"
              >
                <FiX className="w-5 h-5 sm:w-6 sm:h-6" />
              </Button>
            )}
          </div>
        )}

        {/* Modal Body */}
        <div className="mt-4">{children}</div>
      </div>
    </div>
  )

  return createPortal(modalContent, document.body)
}

export default Modal
