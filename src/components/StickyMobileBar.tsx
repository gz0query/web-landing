import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { WHATSAPP_GROUP_URL } from '../lib/classData'

export default function StickyMobileBar() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    function updateVisibility() {
      setVisible(window.scrollY > 380)
    }

    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })

    return () => window.removeEventListener('scroll', updateVisibility)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="sticky-join-bar"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="fixed inset-x-0 bottom-0 z-50 border-t border-[#182336] bg-[#05070A]/90 px-4 py-3 backdrop-blur-md"
        >
          <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[12px] font-bold text-[#F3F6FA]">
                Free Web Dev Class
              </p>
              <p className="text-[11px] text-[#00FF88]">100% Free Cohort</p>
            </div>
            <a
              href={WHATSAPP_GROUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex shrink-0 items-center gap-1.5 rounded-lg bg-[#00FF88] px-4 py-2.5 text-[12px] font-extrabold tracking-wide text-[#030608] uppercase transition-colors hover:bg-[#00E077]"
            >
              <span>Join Group</span>
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
