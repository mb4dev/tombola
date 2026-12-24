export interface BingoState {
    id: string
    estratti: number[]
    corrente: number | null
    inEstrazione: boolean
}

export interface BingoActions {
    estrai(): void
    reset(): void
}

export interface BingoController {
    state: BingoState,
    actions: BingoActions
}

export interface PartitaDto {
  id: string          
  estratti: number[]
  terminata: boolean
}

export const BALL_SIZES = {
  small: 'h-16 w-16 text-2xl',
  medium: 'w-full max-w-18 text-xl',
  large: 'h-56 w-56 text-8xl',
} as const