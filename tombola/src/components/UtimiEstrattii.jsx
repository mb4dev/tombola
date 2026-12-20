import { Buco } from "./Buco";
import { Pallina } from "./Pallina";

const POSTI = 1;
const FORMA = 'h-16 w-16 text-2xl'  

export function UltimiEstratti({ estratti }){
    const ultimi = estratti.slice(-POSTI - 1, -1).reverse()

    return (
    <div class="flex gap-4">
      {Array.from({ length: POSTI }, (_, i) => {
        const numero = ultimi[i]

        return numero ? (
          <Pallina
            key={numero}
            numero={numero}
            colore="bg-secondary"
            textc="text-black"
            classe={`${FORMA} shadow-2xl`}
          />
        ) : (
          <Buco key={`vuoto-${i}`} classe={FORMA} />
        )
      })}
    </div>
    )
}
