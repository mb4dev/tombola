import { NumeroEstratto } from "./NumeroEstratto";
import { UltimiEstratti } from "./UtimiEstrattii";


export function PannelloLaterale({ estratti, corrente, inEstrazione, onEstrai }){

    return (<>
        <section className="col-span-5 flex min-h-0 flex-col items-center justify-center gap-6 rounded-2xl overflow-hidden bg-primary shadow-2xl">
          <NumeroEstratto numero={corrente} inEstrazione={inEstrazione} />
          <UltimiEstratti estratti={estratti}></UltimiEstratti>
          <button className="p-3 bg-red-500" onClick={() => onEstrai()}>ESTRAI</button>
        </section>
    </>);
}