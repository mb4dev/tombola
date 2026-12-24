import { BallSize } from '../constants'

interface BucoProps {
  size: BallSize
  numero?: number | null
  classe?: string
}

const INCAVO = {
  boxShadow:
    'inset 3px 5px 10px rgba(0,0,0,0.6), inset -2px -3px 5px rgba(255,255,255,0.15)',
  textShadow: '0 1px 1px rgba(255,255,255,0.25)',
}

export function Buco({ size, numero, classe = '' }: BucoProps) {
  return (
    <div
      class={`flex aspect-square items-center justify-center rounded-full bg-black/25 font-black text-white/25 ${size} ${classe}`}
      style={INCAVO}
    >
      {numero}
    </div>
  )
}