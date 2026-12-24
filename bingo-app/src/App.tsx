//import { invoke } from "@tauri-apps/api/core";
import { useMemo } from "preact/hooks";
import "./App.css";
import { useBingo } from "./hooks/useBingo";
import { RustStorageService, StorageService } from "./services/storage";
import { PartitaDto } from "./types";
import { PannelloLaterale } from "./components/PannelloLaterale";
import { Tabellone } from "./components/Tabellone";
import { isTauri } from "@tauri-apps/api/core";


export class BrowserStorage implements StorageService {

    async salva(dto: PartitaDto): Promise<void> {
        localStorage.setItem(
            "bingo",
            JSON.stringify(dto),
        );
    }

    async carica(): Promise<PartitaDto> {
        const data = localStorage.getItem("bingo");

        if (!data) {
            return {
              id: crypto.randomUUID(), 
              estratti: [1, 2, 3],
              terminata: false,
              premi: []  
            }
        }

        return JSON.parse(data);
    }
}

function App() {
  const storageService = useMemo(() => {
    if (!isTauri()){
      console.log("Salvataggio in browser");
      return new BrowserStorage();
    }
    
    console.log("Salvataggio in browser");
    return new RustStorageService();
  }, []);

  const { state, actions } = useBingo(storageService)
 
  return (
      <>
      <div class="box-border grid h-screen grid-cols-12 gap-6 p-6 overflow-hidden">
        <Tabellone estratti={state.estratti}/>
        <PannelloLaterale
          state={state}
          onEstrai={actions.estrai}
          onReset={actions.reset}
          onPremio={actions.assegnaPremio}
          onResetPremio={actions.resetPremio}
        />
      </div>
    </>
  );
}

export default App;
