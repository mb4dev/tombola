import { NUMERI } from "./constants";
import { BingoState } from "./types";

export function isGameOver(estratti: number[]) : boolean {
    return estratti.length === NUMERI.length
}

export function newGame(): BingoState {
    return {
        id: crypto.randomUUID(),
        estratti: [],
        corrente : null, 
        inEstrazione: false
    }
}