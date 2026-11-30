import type { ComponentProps } from 'react'

type CardProps = ComponentProps<'article'>

export function Card({ className = '', ...props }: CardProps) {
  return <article className={className} {...props} />
}
