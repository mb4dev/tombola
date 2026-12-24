import { BallSize } from "../constants";
import { Buco } from "./Buco";
import { Pallina } from "./Pallina";

interface CellaProps {
    numero : number | null,
    estratto: boolean
}

export function Cella({numero , estratto} : CellaProps){
    return (<>
        {estratto
            ? <Pallina size={BallSize.media} numero={numero} />
            : <Buco size={BallSize.media} numero={numero} />}
    </>)
}