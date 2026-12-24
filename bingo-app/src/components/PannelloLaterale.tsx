import { isGameOver } from "../functions";
import { BingoState, Premio } from "../types";
import { NumeroEstratto } from "./NumeroEstratto";
import { Premi } from "./Premi";
//import { Premi } from "./Premi";
import { Pulsante } from "./Pulsante";
import { UltimiEstratti } from "./UtimiEstrattii";

interface PannelloLateraleProps {
    state: BingoState,
    onEstrai: () => void
    onReset: () => void
    onPremio: (p: Premio) => void
    onResetPremio: (p: Premio) => void
    
}

export function PannelloLaterale({state, onEstrai, onReset, onPremio, onResetPremio}: PannelloLateraleProps){// { estratti, corrente, inEstrazione, onEstrai }){
    const finita = isGameOver(state.estratti, state.premi)

    return (<>
        <section className="col-span-5 flex min-h-0 flex-col items-center justify-center gap-6 rounded-2xl overflow-hidden bg-primary shadow-2xl">
          <NumeroEstratto numero={state.corrente} inEstrazione={state.inEstrazione} />
          <UltimiEstratti estratti={state.estratti}></UltimiEstratti>
          
            <div class="flex flex-col w-4/5 gap-6">
                <Pulsante onClick={onEstrai} disabled={state.inEstrazione || finita}>
                    Estrai
                </Pulsante>
                <Pulsante onRightClick={onReset} disabled={false}>Nuova partita</Pulsante>
                <Premi premi={state.premi} onPremioClick={onPremio}  onPremioRightClick={onResetPremio}/>
            </div>
        </section>
    </>);
}