import { NUMERI } from "../useTombola";
import { Cella } from "./Cella";

export function Blocco({ numeri, estratti }){
    return (<>
        <div className="grid grid-cols-5 grid-rows-3 gap-2">
            {numeri.map(n => (
                <Cella numero={n} estratto={estratti.includes(n)} key={n}/>
            ))}
        </div>
    </>)
}