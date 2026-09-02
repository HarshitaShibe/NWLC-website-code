import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

const PJS = '"Plus Jakarta Sans", system-ui, sans-serif'
const EASE = [0.16, 1, 0.3, 1] as const
const STORAGE_KEY = 'nwlc-disclaimer-session'

const DISCLAIMER_TEXT =
  'The information provided on this website is intended for general informational purposes and does not constitute legal advice. No advocate-client relationship is created solely by accessing or using this website. Legal advice depends on the facts and circumstances of each matter and applicable law. Engagements are subject to formal acceptance and applicable professional requirements.'

export default function DisclaimerModal() {
  const [open, setOpen] = useState(() => {
    try {
      return !window.sessionStorage.getItem(STORAGE_KEY)
    } catch {
      return true
    }
  })
  const reduce = useReducedMotion()
  const dialogRef = useRef<HTMLDivElement>(null)
  const agreeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return

    const prevOverflow = document.body.style.overflow
    const prevOverscroll = document.body.style.overscrollBehavior
    document.body.style.overflow = 'hidden'
    document.body.style.overscrollBehavior = 'contain'

    const appRoot = document.getElementById('root')
    if (appRoot) appRoot.setAttribute('inert', '')

    agreeButtonRef.current?.focus()

    const isInsideDialog = (target: EventTarget | null) => !!(target instanceof Node && dialogRef.current?.contains(target))

    const blockScrollKeys = (e: KeyboardEvent) => {
      const scrollKeys = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ']
      if (scrollKeys.includes(e.key) && !isInsideDialog(e.target)) {
        e.preventDefault()
      }
      if (e.key === 'Escape') {
        e.preventDefault()
      }
      if (e.key === 'Tab') {
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
        if (!focusable || focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    const blockWheelAndTouch = (e: Event) => {
      if (!isInsideDialog(e.target)) e.preventDefault()
    }

    document.addEventListener('keydown', blockScrollKeys, true)
    document.addEventListener('wheel', blockWheelAndTouch, { passive: false })
    document.addEventListener('touchmove', blockWheelAndTouch, { passive: false })

    return () => {
      document.body.style.overflow = prevOverflow
      document.body.style.overscrollBehavior = prevOverscroll
      if (appRoot) appRoot.removeAttribute('inert')
      document.removeEventListener('keydown', blockScrollKeys, true)
      document.removeEventListener('wheel', blockWheelAndTouch)
      document.removeEventListener('touchmove', blockWheelAndTouch)
    }
  }, [open])

  const agree = () => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, '1')
    } catch {
      // ignore — worst case it shows again next load
    }
    setOpen(false)
  }

  const modal = (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.4, ease: EASE }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-x-hidden overflow-y-auto bg-[#1C2A31]/60 px-4 py-6 backdrop-blur-[3px] sm:px-6"
          style={{
            paddingTop: 'max(1.5rem, env(safe-area-inset-top))',
            paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))',
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="disclaimer-heading"
        >
          <motion.div
            ref={dialogRef}
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 14 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: reduce ? 0 : 0.45, ease: EASE, delay: reduce ? 0 : 0.05 }}
            style={{ fontFamily: PJS, overscrollBehavior: 'contain', WebkitOverflowScrolling: 'touch' }}
            className="my-auto max-h-[74vh] w-full max-w-[340px] overflow-y-auto rounded-[16px] bg-[#F4F7F6] p-4 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.55)] sm:max-h-[80vh] sm:max-w-[400px] sm:rounded-[18px] sm:p-5 lg:max-h-[88vh] lg:max-w-[440px] lg:rounded-[20px] lg:p-7"
          >
            <h2
              id="disclaimer-heading"
              className="text-[0.92rem] font-semibold leading-tight tracking-[-0.01em] text-[#2A3A42] sm:text-[1.05rem] lg:text-[1.25rem]"
            >
              Disclaimer
            </h2>

            <p className="mt-2 text-[0.7rem] font-normal leading-[1.45] text-[#2A3A42]/75 [text-wrap:pretty] sm:mt-2.5 sm:text-[0.76rem] sm:leading-[1.5] lg:mt-3 lg:text-[0.82rem] lg:leading-[1.55]">
              {DISCLAIMER_TEXT}
            </p>

            <button
              ref={agreeButtonRef}
              type="button"
              onClick={agree}
              className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-[#2A3A42] px-4 py-2 text-[0.72rem] font-semibold tracking-[0.01em] text-white transition-colors duration-300 [-webkit-tap-highlight-color:transparent] [touch-action:manipulation] hover:bg-[#3F5866] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F5866] sm:mt-4 sm:w-auto sm:px-5 sm:py-2.5 sm:text-[0.76rem] lg:mt-5 lg:py-[10px] lg:text-[0.8rem]"
            >
              I Agree &amp; Continue
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )

  return createPortal(modal, document.body)
}