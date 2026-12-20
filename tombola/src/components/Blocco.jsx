import { NUMERI } from "../useTombola";
import { Cella } from "./Cella";

export function Blocco({ numeri}){
    return (<>
        <div className="grid grid-cols-5 grid-rows-3 gap-3">
            {numeri.map(n => (
                <Cella numero={n} estratto={true} key={n}/>
            ))}
        </div>
    </>)
}