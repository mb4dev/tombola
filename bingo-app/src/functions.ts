import { NUMERI } from "./constants";
import { BingoState, PartitaDto } from "./types";

export function isGameOver(estratti: number[]) : boolean {
    return estratti.length === NUMERI.length
}

export function toPartitaDTO(state: BingoState) : PartitaDto {
    return {
        id: state.id, 
        estratti: state.estratti, 
        premi : state.premi, 
        terminata: isGameOver(state.estratti)
    }
}

export function fromPartitaDto(
  dto: PartitaDto,
  createNewGame: () => BingoState
): BingoState {
  const base = createNewGame();
  return {
    ...base,
    id: dto.id,
    estratti: dto.estratti,
    premi: dto.premi,
    corrente: dto.estratti.length > 0 ? dto.estratti[dto.estratti.length - 1] : null,
    inEstrazione: false,
  };
}

export function newGame(): BingoState {
    return {
        id: crypto.randomUUID(),
        estratti: [],
        corrente : null, 
        inEstrazione: false,
        premi : []
    }
}