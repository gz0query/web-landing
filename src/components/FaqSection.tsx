import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion'
import { FAQS } from '../lib/classData'

export default function FaqSection() {
  return (
    <section className="mx-auto max-w-lg px-4 pt-4 pb-8">
      <p className="mb-1 text-[11px] font-bold tracking-[0.14em] text-[#00E5FF] uppercase">
        Quick Answers
      </p>
      <h2 className="mb-3.5 text-[18px] font-bold text-[#F3F6FA]">
        Before You Join
      </h2>
      <Accordion type="single" collapsible>
        {FAQS.map((faq, index) => (
          <AccordionItem
            key={faq.question}
            value={`faq-${index}`}
            className="mb-2.5 rounded-xl border border-[#182336] bg-[#0B1019] px-4"
          >
            <AccordionTrigger className="py-3.5 text-left text-[13.5px] font-semibold text-[#F3F6FA] hover:no-underline">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="pb-4 text-[12.5px] leading-relaxed text-[#94A3B8]">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}
