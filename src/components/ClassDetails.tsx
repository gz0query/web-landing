import { useState } from 'react'
import {
  Code2,
  Cpu,
  FolderCode,
  Gift,
  Globe,
  Layout,
  Palette,
  Server,
  type LucideIcon,
} from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { BONUSES, CURRICULUM } from '../lib/classData'

type ActiveTab = 'curriculum' | 'bonuses'

const curriculumIcons: LucideIcon[] = [Layout, Server, Cpu]
const bonusIcons: LucideIcon[] = [Globe, Palette, FolderCode]

export default function ClassDetails() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('curriculum')
  const items = activeTab === 'curriculum' ? CURRICULUM : BONUSES
  const icons = activeTab === 'curriculum' ? curriculumIcons : bonusIcons

  return (
    <section className="mx-auto max-w-lg px-4 py-4">
      <div
        role="tablist"
        aria-label="Class details"
        className="mb-4 grid grid-cols-2 rounded-xl border border-[#182336] bg-[#0B1019] p-1"
      >
        <button
          id="curriculum-tab"
          type="button"
          role="tab"
          aria-selected={activeTab === 'curriculum'}
          aria-controls="class-details-panel"
          onClick={() => setActiveTab('curriculum')}
          className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-[13px] ${
            activeTab === 'curriculum'
              ? 'border border-[#24344D] bg-[#111827] font-bold text-[#F3F6FA] shadow-sm'
              : 'font-semibold text-[#94A3B8] transition-colors hover:text-[#F3F6FA]'
          }`}
        >
          <Code2 aria-hidden="true" className="h-4 w-4 text-[#00FF88]" />
          <span>Curriculum</span>
        </button>
        <button
          id="bonuses-tab"
          type="button"
          role="tab"
          aria-selected={activeTab === 'bonuses'}
          aria-controls="class-details-panel"
          onClick={() => setActiveTab('bonuses')}
          className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-[13px] ${
            activeTab === 'bonuses'
              ? 'border border-[#24344D] bg-[#111827] font-bold text-[#F3F6FA] shadow-sm'
              : 'font-semibold text-[#94A3B8] transition-colors hover:text-[#F3F6FA]'
          }`}
        >
          <Gift aria-hidden="true" className="h-4 w-4 text-[#00E5FF]" />
          <span>Free Bonuses</span>
        </button>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeTab}
          id="class-details-panel"
          role="tabpanel"
          aria-labelledby={
            activeTab === 'curriculum' ? 'curriculum-tab' : 'bonuses-tab'
          }
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="space-y-2.5"
        >
          {items.map((item, index) => {
            const Icon = icons[index]

            return (
              <article
                key={item.title}
                className="flex items-start gap-3.5 rounded-xl border border-[#182336] bg-[#0B1019] p-4"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#182336] bg-[#111827]">
                  <Icon
                    aria-hidden="true"
                    className={`h-4 w-4 ${
                      activeTab === 'curriculum'
                        ? 'text-[#00FF88]'
                        : 'text-[#00E5FF]'
                    }`}
                  />
                </div>
                <div>
                  <h3 className="text-[14px] font-bold text-[#F3F6FA]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-[#94A3B8]">
                    {item.description}
                  </p>
                </div>
              </article>
            )
          })}
        </motion.div>
      </AnimatePresence>
    </section>
  )
}
