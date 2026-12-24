import type { JSX } from 'preact'
import { BallSize } from '../constants'

interface PallinaProps {
  size: BallSize
  numero: number | null
  classe?: string
  style?: JSX.CSSProperties
}

const RIFLESSO = {
  background:
    'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.55), transparent 40%, rgba(0,0,0,0.35) 100%)',
}

export function Pallina({ size, numero, classe = '', style }: PallinaProps) {
  return (
    <div
      class={`relative flex aspect-square items-center justify-center rounded-full bg-secondary font-black text-black ${size} ${classe}`}
      style={style}
    >
      {numero}
      <div class="pointer-events-none absolute inset-0 rounded-full" style={RIFLESSO} />
    </div>
  )
}