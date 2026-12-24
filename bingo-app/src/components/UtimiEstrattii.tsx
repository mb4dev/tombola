import { BallSize } from "../constants";
import { Buco } from "./Buco";
import { Pallina } from "./Pallina";

const POSTI = 1;
//const FORMA = 'h-16 w-16 text-2xl'  

interface UltimiEstrattiProps {
    estratti : number[]
}


export function UltimiEstratti({ estratti } : UltimiEstrattiProps){
    const ultimi = estratti.slice(-POSTI - 1, -1).reverse()

    return (
    <div class="flex gap-4">
      {Array.from({ length: POSTI }, (_, i) => {
        const numero = ultimi[i]

        return numero ? (
          <Pallina key={numero} numero={numero} size={BallSize.piccola} classe="shadow-2xl"/>
        ) : (
          <Buco numero={null} size={BallSize.piccola} key={`vuoto-${i}`}/>
        )
      })}
    </div>
    )
}
