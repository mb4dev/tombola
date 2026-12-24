//import { invoke } from "@tauri-apps/api/core";
import { useMemo } from "preact/hooks";
import "./App.css";
import { useBingo } from "./hooks/useBingo";
import { RustStorageService, StorageService } from "./services/storage";
import { BingoState, PartitaDto } from "./types";
import { PannelloLaterale } from "./components/PannelloLaterale";
import { Tabellone } from "./components/Tabellone";
import { newGame } from "./functions";


export class BrowserStorage implements StorageService {

    async salva(dto: PartitaDto): Promise<void> {
        localStorage.setItem(
            "bingo",
            JSON.stringify(dto),
        );
    }

    async carica(): Promise<BingoState> {
        const data = localStorage.getItem("bingo");

        if (!data) {
            return newGame();
        }

        return JSON.parse(data);
    }
}

function App() {
  const storageService = useMemo(() => {
    console.log("Salvataggio in browser");
    if (!window.__TAURI_INTERNALS__) {
      return new BrowserStorage();
    }

    return new RustStorageService();
  }, []);

  const { state, actions } = useBingo(storageService)
 
  return (
      <>
      <div class="grid h-dvh grid-cols-12 gap-6 p-10 overflow-hidden">
        <Tabellone estratti={state.estratti}/>
        <PannelloLaterale
          state={state}
          onEstrai={actions.estrai}
          onReset={actions.reset}
        />
      </div>
    </>
  );
}

export default App;
