import { invoke } from "@tauri-apps/api/core"
import { BingoState, PartitaDto } from "../types"

export interface StorageService {
    salva(dto: PartitaDto): Promise<void>
    carica(): Promise<BingoState>
}


export class RustStorageService implements StorageService{
    salva(dto: PartitaDto): Promise<void> {
        return invoke("save", { dto: dto});
    }
    carica(): Promise<BingoState> {
        throw new Error("Method not implemented.")
    }
}

