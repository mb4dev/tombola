import { isGameOver } from "../functions";
import { BingoState } from "../types";
import { NumeroEstratto } from "./NumeroEstratto";
//import { Premi } from "./Premi";
import { Pulsante } from "./Pulsante";
import { UltimiEstratti } from "./UtimiEstrattii";

interface PannelloLateraleProps {
    state: BingoState,
    onEstrai: () => void
    onReset: () => void
}

export function PannelloLaterale({state, onEstrai, onReset}: PannelloLateraleProps){// { estratti, corrente, inEstrazione, onEstrai }){
    const finita = isGameOver(state.estratti)

    return (<>
        <section className="col-span-5 flex min-h-0 flex-col items-center justify-center gap-6 rounded-2xl overflow-hidden bg-primary shadow-2xl">
          <NumeroEstratto numero={state.corrente} inEstrazione={state.inEstrazione} />
          <UltimiEstratti estratti={state.estratti}></UltimiEstratti>
          
          <div class="flex flex-col w-4/5 gap-4">
            <Pulsante onClick={onEstrai} disabled={state.inEstrazione || finita}>
              Estrai
            </Pulsante>
            <Pulsante onClick={onReset} disabled={false}>
              Nuova partita
            </Pulsante>
            </div>
        </section>
    </>);
}