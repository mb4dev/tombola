//import { invoke } from "@tauri-apps/api/core";
import { useMemo } from "preact/hooks";
import "./App.css";
import { useBingo } from "./hooks/useBingo";
import { RustStorageService, StorageService } from "./services/storage";
import { BingoState } from "./types";
import { PannelloLaterale } from "./components/PannelloLaterale";
import { Tabellone } from "./components/Tabellone";
import { newGame } from "./functions";


export class BrowserStorage implements StorageService {

    async salva(state: BingoState): Promise<void> {
        localStorage.setItem(
            "bingo",
            JSON.stringify(state),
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
    return new RustStorageService();
  }, []);

  const { state, actions } = useBingo(storageService)
 
  return (
      <>
      <div class="grid h-dvh grid-cols-12 gap-8 p-12 overflow-hidden">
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
