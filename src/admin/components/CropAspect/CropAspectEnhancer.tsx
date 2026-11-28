'use client'

import React, { useEffect } from 'react'

interface Preset {
  id: string
  label: string
  ratio: number | null
  description?: string
}

const PRESETS: Preset[] = [
  { id: 'free', label: 'Free', ratio: null, description: 'Custom unconstrained crop' },
  { id: '16-9', label: '16:9 Banner', ratio: 16 / 9, description: 'Wide banners & video thumbnails (1920x1080)' },
  { id: '3-2', label: '3:2 Landscape', ratio: 3 / 2, description: 'Standard 35mm DSLR landscape photo' },
  { id: '4-3', label: '4:3 Card', ratio: 4 / 3, description: 'Standard gallery & event cards' },
  { id: '1-1', label: '1:1 Square', ratio: 1, description: 'Square avatars, logos & profile pictures' },
  { id: '4-5', label: '4:5 Portrait', ratio: 4 / 5, description: 'Social & vertical cards (1080x1350)' },
  { id: '3-4', label: '3:4 Vertical', ratio: 3 / 4, description: 'Vertical portrait photo & brochure layout' },
  { id: '2-3', label: '2:3 Tall', ratio: 2 / 3, description: 'Tall vertical photography' },
]

// Global tracking of current active aspect ratio
let activeLockedRatio: number | null = null

/**
 * Finds the ReactCrop class instance by traversing React 18 Fiber from .ReactCrop DOM node.
 */
function getReactCropInstance(): any {
  const cropEl = document.querySelector('.ReactCrop')
  if (!cropEl) return null

  const fiberKey = Object.keys(cropEl).find((k) => k.startsWith('__reactFiber$'))
  if (!fiberKey) return null

  let fiber = (cropEl as any)[fiberKey]
  while (fiber) {
    const node = fiber.stateNode
    if (
      node &&
      (typeof node.onCropPointerDown === 'function' ||
        typeof node.resizeCrop === 'function' ||
        node.componentRef !== undefined)
    ) {
      return node
    }
    fiber = fiber.return
  }
  return null
}

/**
 * Permanently locks or unlocks the aspect ratio on the ReactCrop instance.
 * Uses a getter/setter on `instance.props` with a Proxy so React re-renders CANNOT overwrite the lock.
 */
function applyLockedAspectToInstance(instance: any, ratio: number | null) {
  if (!instance) return
  activeLockedRatio = ratio && ratio > 0 ? ratio : null

  if (!instance.__aspectInterceptorActive) {
    instance.__aspectInterceptorActive = true
    let internalProps = instance.props

    try {
      Object.defineProperty(instance, 'props', {
        get() {
          if (!activeLockedRatio) return internalProps
          return new Proxy(internalProps, {
            get(target, prop) {
              if (prop === 'aspect') return activeLockedRatio
              return (target as any)[prop]
            },
          })
        },
        set(newProps) {
          internalProps = newProps
        },
        configurable: true,
        enumerable: true,
      })
    } catch {
      // Fallback direct assignment if defineProperty fails
      if (instance.props) {
        instance.props.aspect = activeLockedRatio || 0
      }
    }
  } else if (instance.props && !instance.__aspectInterceptorActive) {
    instance.props.aspect = activeLockedRatio || 0
  }

  // Update visual CSS class on ReactCrop container
  const el = instance.componentRef?.current || document.querySelector('.ReactCrop')
  if (el) {
    if (activeLockedRatio) {
      el.classList.add('ReactCrop--fixed-aspect')
    } else {
      el.classList.remove('ReactCrop--fixed-aspect')
    }
  }
}

/**
 * Smoothly recalculates and applies a centered crop matching the target ratio.
 * Updates atomically without triggering reset or two-phase flash.
 */
function applyAspectCropSmooth(instance: any, ratio: number | null): boolean {
  if (!instance) return false

  applyLockedAspectToInstance(instance, ratio)

  // In Free mode, unlock but leave the current crop position as-is
  if (!ratio || ratio <= 0) return true

  const box = instance.getBox ? instance.getBox() : null
  const mediaImg =
    (instance.mediaRef?.current?.querySelector('img') as HTMLImageElement | null) ||
    (document.querySelector('.edit-upload__focal-wrapper img') as HTMLImageElement | null)

  const containerW = box?.width || mediaImg?.clientWidth || 0
  const containerH = box?.height || mediaImg?.clientHeight || 0

  // Handle image load race condition
  if (!containerW || !containerH) {
    if (mediaImg && !mediaImg.complete) {
      mediaImg.addEventListener(
        'load',
        () => {
          const freshInstance = getReactCropInstance()
          if (freshInstance && activeLockedRatio === ratio) {
            applyAspectCropSmooth(freshInstance, ratio)
          }
        },
        { once: true }
      )
    }
    return false
  }

  const containerAspect = containerW / containerH
  let cropWidthPct = 0
  let cropHeightPct = 0

  if (containerAspect > ratio) {
    // Image container is wider than target ratio: fit to 88% height, scale width
    cropHeightPct = 88
    const pixelH = (cropHeightPct / 100) * containerH
    const pixelW = pixelH * ratio
    cropWidthPct = (pixelW / containerW) * 100
  } else {
    // Image container is taller than target ratio: fit to 88% width, scale height
    cropWidthPct = 88
    const pixelW = (cropWidthPct / 100) * containerW
    const pixelH = pixelW / ratio
    cropHeightPct = (pixelH / containerH) * 100
  }

  const cropXPct = (100 - cropWidthPct) / 2
  const cropYPct = (100 - cropHeightPct) / 2

  const percentCrop = {
    unit: '%' as const,
    x: Math.max(0, cropXPct),
    y: Math.max(0, cropYPct),
    width: Math.min(100, cropWidthPct),
    height: Math.min(100, cropHeightPct),
  }

  const pixelCrop = {
    unit: 'px' as const,
    x: (percentCrop.x / 100) * containerW,
    y: (percentCrop.y / 100) * containerH,
    width: (percentCrop.width / 100) * containerW,
    height: (percentCrop.height / 100) * containerH,
  }

  // Directly update Payload's EditUpload state in one frame
  if (typeof instance.props?.onChange === 'function') {
    instance.props.onChange(pixelCrop, percentCrop)
  }

  if (typeof instance.props?.onComplete === 'function') {
    instance.props.onComplete(pixelCrop, percentCrop)
  }

  return true
}

export const CropAspectEnhancer: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  useEffect(() => {
    let activePresetId = 'free'
    let lastObservedSidebar: Element | null = null

    const checkAndInject = () => {
      const sidebar = document.querySelector('.edit-upload__sidebar')
      const reactCrop = document.querySelector('.ReactCrop')
      const cropTool = document.querySelector('.edit-upload__crop')

      // Drawer closed: reset session tracking
      if (!sidebar) {
        lastObservedSidebar = null
        activePresetId = 'free'
        activeLockedRatio = null
        return
      }

      // New drawer session detected: cleanly reset preset and lock
      if (sidebar !== lastObservedSidebar) {
        lastObservedSidebar = sidebar
        activePresetId = 'free'
        activeLockedRatio = null
      }

      const existingSelector = sidebar.querySelector('.kmct-aspect-ratio-selector') as HTMLElement | null

      // If ReactCrop is unmounted or admin switched to Focal Point tab
      if (!reactCrop || !cropTool) {
        if (existingSelector) {
          existingSelector.style.display = 'none'
        }
        return
      }

      // Restore visibility if Crop tool is active
      if (existingSelector) {
        existingSelector.style.display = 'block'
        return
      }

      // Strictly target the Crop tool group (first group in EditUpload), never Focal Point
      const groupWraps = sidebar.querySelectorAll('.edit-upload__groupWrap')
      const cropGroup = groupWraps[0]
      if (!cropGroup) return

      const inputsWrap = cropGroup.querySelector('.edit-upload__inputsWrap')
      if (!inputsWrap) return

      const container = document.createElement('div')
      container.className = 'kmct-aspect-ratio-selector'
      container.setAttribute('role', 'region')
      container.setAttribute('aria-label', 'Image Crop Aspect Ratio')

      const header = document.createElement('div')
      header.className = 'kmct-aspect-header'

      const title = document.createElement('span')
      title.innerText = 'Aspect Ratio'

      const statusBadge = document.createElement('span')
      statusBadge.className = 'kmct-aspect-status'
      statusBadge.setAttribute('aria-live', 'polite')
      statusBadge.innerText = 'Freeform'

      header.appendChild(title)
      header.appendChild(statusBadge)
      container.appendChild(header)

      const pillsGrid = document.createElement('div')
      pillsGrid.className = 'kmct-aspect-pills'
      pillsGrid.setAttribute('role', 'radiogroup')
      pillsGrid.setAttribute('aria-label', 'Aspect ratio presets')

      const updateButtonsActive = () => {
        const buttons = pillsGrid.querySelectorAll<HTMLButtonElement>('.kmct-aspect-pill')
        const activePreset = PRESETS.find((p) => p.id === activePresetId)

        if (activePreset?.ratio) {
          statusBadge.innerText = `🔒 Locked ${activePreset.label.split(' ')[0]}`
          statusBadge.style.color = 'var(--theme-success-500, #10b981)'
          statusBadge.style.fontWeight = '600'
        } else {
          statusBadge.innerText = '🔓 Freeform'
          statusBadge.style.color = 'inherit'
          statusBadge.style.fontWeight = '500'
        }

        buttons.forEach((btn) => {
          const isSelected = btn.dataset.presetId === activePresetId
          btn.setAttribute('aria-checked', isSelected ? 'true' : 'false')
          btn.tabIndex = isSelected ? 0 : -1

          if (isSelected) {
            btn.style.backgroundColor = 'var(--theme-elevation-800, #181b1e)'
            btn.style.color = '#ffffff'
            btn.style.borderColor = 'var(--theme-elevation-800, #181b1e)'
            btn.style.fontWeight = '600'
          } else {
            btn.style.backgroundColor = 'var(--theme-elevation-50, #f8fafc)'
            btn.style.color = 'inherit'
            btn.style.borderColor = 'var(--theme-elevation-200, #e2e8f0)'
            btn.style.fontWeight = '500'
          }
        })
      }

      PRESETS.forEach((preset) => {
        const btn = document.createElement('button')
        btn.type = 'button'
        btn.className = 'kmct-aspect-pill'
        btn.dataset.presetId = preset.id
        btn.setAttribute('role', 'radio')
        btn.innerText = preset.label
        if (preset.description) btn.title = preset.description

        btn.addEventListener('click', (e) => {
          e.preventDefault()
          activePresetId = preset.id
          updateButtonsActive()

          const instance = getReactCropInstance()
          applyAspectCropSmooth(instance, preset.ratio)
        })

        pillsGrid.appendChild(btn)
      })

      // Idempotently ensure locked aspect ratio on handle drag
      if (reactCrop && !(reactCrop as HTMLElement).dataset.cropAspectBound) {
        ;(reactCrop as HTMLElement).dataset.cropAspectBound = 'true'
        const reapplyLockOnInteraction = () => {
          const instance = getReactCropInstance()
          if (instance && activeLockedRatio) {
            applyLockedAspectToInstance(instance, activeLockedRatio)
          }
        }
        reactCrop.addEventListener('pointerdown', reapplyLockOnInteraction, { capture: true })
        reactCrop.addEventListener('mousedown', reapplyLockOnInteraction, { capture: true })
      }

      // Idempotently reset to Freeform when width/height inputs are changed
      const inputs = inputsWrap.querySelectorAll<HTMLInputElement>('input')
      inputs.forEach((input) => {
        if (!input.dataset.cropAspectBound) {
          input.dataset.cropAspectBound = 'true'
          const handleManualInput = () => {
            activePresetId = 'free'
            const instance = getReactCropInstance()
            applyLockedAspectToInstance(instance, null)
            updateButtonsActive()
          }
          input.addEventListener('input', handleManualInput)
          input.addEventListener('change', handleManualInput)
        }
      })

      // Idempotently attach to Crop reset button
      const resetBtn = cropGroup.querySelector<HTMLButtonElement>('.edit-upload__reset')
      if (resetBtn && !resetBtn.dataset.cropAspectBound) {
        resetBtn.dataset.cropAspectBound = 'true'
        resetBtn.addEventListener('click', () => {
          activePresetId = 'free'
          const instance = getReactCropInstance()
          applyLockedAspectToInstance(instance, null)
          updateButtonsActive()
        })
      }

      container.appendChild(pillsGrid)
      inputsWrap.parentNode?.insertBefore(container, inputsWrap)
      updateButtonsActive()

      // Ensure clean unlocked initial state
      const initialInstance = getReactCropInstance()
      if (initialInstance) {
        applyLockedAspectToInstance(initialInstance, null)
      }
    }

    const observer = new MutationObserver(() => {
      checkAndInject()
    })

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    })

    checkAndInject()

    return () => {
      observer.disconnect()
    }
  }, [])

  return <>{children}</>
}

export default CropAspectEnhancer
