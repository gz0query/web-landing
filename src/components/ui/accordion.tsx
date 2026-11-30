import {
  createContext,
  useContext,
  useId,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import { ChevronDown } from 'lucide-react'

type AccordionContextValue = {
  value: string | undefined
  setValue: (value: string | undefined) => void
  collapsible: boolean
}

type AccordionItemContextValue = {
  open: boolean
  value: string
  triggerId: string
  contentId: string
}

const AccordionContext = createContext<AccordionContextValue | null>(null)
const AccordionItemContext = createContext<AccordionItemContextValue | null>(
  null,
)

type AccordionProps = {
  type: 'single'
  collapsible?: boolean
  children: ReactNode
  className?: string
}

export function Accordion({
  type,
  collapsible = false,
  children,
  className = '',
}: AccordionProps) {
  const [value, setValue] = useState<string>()

  if (type !== 'single') {
    throw new Error(`Unsupported accordion type: ${type}`)
  }

  return (
    <AccordionContext.Provider value={{ value, setValue, collapsible }}>
      <div className={className}>{children}</div>
    </AccordionContext.Provider>
  )
}

type AccordionItemProps = HTMLAttributes<HTMLDivElement> & {
  value: string
}

export function AccordionItem({
  value,
  className = '',
  children,
  ...props
}: AccordionItemProps) {
  const accordion = useContext(AccordionContext)

  if (!accordion) {
    throw new Error('AccordionItem must be rendered inside Accordion.')
  }

  const id = useId()
  const open = accordion.value === value

  return (
    <AccordionItemContext.Provider
      value={{
        open,
        value,
        triggerId: `${id}-trigger`,
        contentId: `${id}-content`,
      }}
    >
      <div
        className={className}
        data-state={open ? 'open' : 'closed'}
        {...props}
      >
        {children}
      </div>
    </AccordionItemContext.Provider>
  )
}

type AccordionTriggerProps = ButtonHTMLAttributes<HTMLButtonElement>

export function AccordionTrigger({
  className = '',
  children,
  ...props
}: AccordionTriggerProps) {
  const accordion = useContext(AccordionContext)
  const item = useContext(AccordionItemContext)

  if (!accordion || !item) {
    throw new Error('AccordionTrigger must be rendered inside AccordionItem.')
  }

  const { setValue, collapsible } = accordion
  const { open, value, triggerId, contentId } = item

  function toggle() {
    if (open) {
      if (collapsible) {
        setValue(undefined)
      }
      return
    }

    setValue(value)
  }

  return (
    <button
      type="button"
      id={triggerId}
      aria-expanded={open}
      aria-controls={contentId}
      className={`group flex w-full items-center justify-between ${className}`}
      onClick={toggle}
      {...props}
    >
      {children}
      <ChevronDown
        aria-hidden="true"
        className="ml-3 h-4 w-4 shrink-0 text-[#64748B] transition-transform group-aria-expanded:rotate-180"
      />
    </button>
  )
}

type AccordionContentProps = HTMLAttributes<HTMLDivElement>

export function AccordionContent({
  className = '',
  children,
  ...props
}: AccordionContentProps) {
  const item = useContext(AccordionItemContext)

  if (!item) {
    throw new Error('AccordionContent must be rendered inside AccordionItem.')
  }

  return (
    <div
      id={item.contentId}
      role="region"
      aria-labelledby={item.triggerId}
      hidden={!item.open}
      className={className}
      {...props}
    >
      {children}
    </div>
  )
}
