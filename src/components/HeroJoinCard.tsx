import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Copy,
  Lock,
  ShieldCheck,
  Terminal,
} from 'lucide-react'
import { motion } from 'motion/react'
import { Card } from './ui/card'
import { BRAND, WHATSAPP_GROUP_URL } from '../lib/classData'

function copyWithTextareaFallback(text: string) {
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.setAttribute('aria-hidden', 'true')
  textarea.tabIndex = -1
  textarea.style.position = 'fixed'
  textarea.style.left = '-9999px'

  document.body.appendChild(textarea)
  textarea.select()

  try {
    if (!document.execCommand('copy')) {
      throw new Error('The browser did not copy the invite link.')
    }
  } finally {
    textarea.remove()
  }
}

export default function HeroJoinCard() {
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(
    () => () => {
      if (resetTimer.current !== null) {
        clearTimeout(resetTimer.current)
      }
    },
    [],
  )

  async function handleCopyLink() {
    setCopyError(false)

    try {
      if (navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(WHATSAPP_GROUP_URL)
        } catch {
          copyWithTextareaFallback(WHATSAPP_GROUP_URL)
        }
      } else {
        copyWithTextareaFallback(WHATSAPP_GROUP_URL)
      }

      setCopied(true)
      if (resetTimer.current !== null) {
        clearTimeout(resetTimer.current)
      }
      resetTimer.current = setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
      setCopyError(true)
    }
  }

  return (
    <motion.main
      className="mx-auto max-w-lg px-4 pt-2 pb-6"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      <section className="text-center">
        <span className="inline-flex items-center rounded-full border border-[#00E5FF]/25 bg-[#00E5FF]/10 px-2.5 py-1 text-[11px] font-bold tracking-[0.12em] text-[#00E5FF] uppercase">
          GZOQUERY ACADEMY HUB
        </span>
        <h1 className="mt-3 text-[26px] leading-[1.15] font-extrabold tracking-tight text-[#F3F6FA] sm:text-[32px]">
          Build Real Websites &{' '}
          <span className="text-[#00FF88]">Code 10x Faster with AI</span>
        </h1>
        <p className="mx-auto mt-2.5 max-w-md text-[14px] leading-relaxed text-[#94A3B8]">
          Learn HTML, CSS, JavaScript, Backend basics, and AI Vibe Coding from
          scratch—plus region-free AI models and Canva Pro.
        </p>
      </section>

      <Card className="relative mt-5 overflow-hidden rounded-2xl border border-[#182336] bg-[#0B1019] p-5 shadow-[0_0_40px_rgba(0,255,136,0.06)]">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#00FF88] via-[#00E5FF] to-transparent"
        />

        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#00FF88]/40 bg-[#111827]">
            {/* Replace the Terminal icon with an image logo here if desired. */}
            <Terminal aria-hidden="true" className="h-5 w-5 text-[#00FF88]" />
          </div>
          <div className="min-w-0">
            <h2 className="text-[15px] leading-snug font-bold text-[#F3F6FA]">
              Free AI Web Dev Masterclass
            </h2>
            <p className="mt-0.5 flex items-center gap-2 text-[12px] text-[#94A3B8]">
              <ShieldCheck
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0 text-[#00E5FF]"
              />
              <span>Official WhatsApp Group • Hosted by Goodluck Bello</span>
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-[#182336] bg-[#05070A]/80 p-3.5">
          <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[#00E5FF] uppercase">
            <Lock aria-hidden="true" className="h-3 w-3" />
            <span>Group Description</span>
          </div>
          <p className="text-[12.5px] leading-relaxed text-[#94A3B8]">
            {BRAND.groupDescription}
          </p>
        </div>

        <a
          href={WHATSAPP_GROUP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#00FF88] text-[12px] font-extrabold tracking-wide text-[#030608] uppercase shadow-[0_0_24px_rgba(0,255,136,0.28)] transition-all hover:bg-[#00E077] active:scale-[0.99] min-[380px]:text-[14px]"
        >
          <span className="whitespace-nowrap">Join Official WhatsApp Group</span>
          <ArrowUpRight
            aria-hidden="true"
            className="h-4 w-4 stroke-[2.5]"
          />
        </a>

        <button
          type="button"
          onClick={handleCopyLink}
          className="mt-2.5 flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#182336] bg-transparent text-[12.5px] font-semibold text-[#00E5FF] transition-colors hover:border-[#00E5FF]/50 hover:bg-[#111827]"
        >
          {copied ? (
            <>
              <Check
                aria-hidden="true"
                className="h-3.5 w-3.5 text-[#00FF88]"
              />
              <span>WhatsApp Group Link Copied</span>
            </>
          ) : (
            <>
              <Copy aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Copy WhatsApp Group Link</span>
            </>
          )}
        </button>
        <p aria-live="polite" className="sr-only">
          {copyError ? 'Could not copy the invite link. Please try again.' : ''}
        </p>

        <div className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-[#64748B] sm:gap-4">
          <span className="whitespace-nowrap">100% Free Access</span>
          <span aria-hidden="true">•</span>
          <span className="whitespace-nowrap">Instant Entry</span>
          <span aria-hidden="true">•</span>
          <span className="whitespace-nowrap">No Spam</span>
        </div>
      </Card>
    </motion.main>
  )
}
