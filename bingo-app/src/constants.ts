
export const NUMERI : Array<number>= Array.from({ length: 90 }, (_, i) => i + 1);
export const PREMI = [
    "ambo",
    "terno",
    "quaterna",
    "tombola"
] as const;

export const DURATA_ESTRAZIONE : number = 500;

export const BallSize = {
  piccola: 'h-14 w-14 text-2xl',
  media: 'w-full max-w-18 text-xl',
  grande: 'h-56 w-56 text-8xl',
} as const

export type BallSize = (typeof BallSize)[keyof typeof BallSize]