
// import { useEffect, useState } from "preact/hooks";
// import { NUMERI } from "../useTombola";
// import { Pallina } from "./Pallina";

// export function NumeroEstratto({ numero, inEstrazione }){

//     const [casuale, setCasuale] = useState(null);

//     useEffect
//     (() => {
//         if (!inEstrazione) return;

//         const timerId = setInterval(() => {
//             setCasuale(NUMERI[Math.floor(Math.random() * NUMERI.length)])
//         }, 80)

//         return () => clearInterval(timerId);
//     }, [inEstrazione])

//     const mostrato = inEstrazione ? casuale : numero

//     return (
//         <>
//               <Pallina 
//                 numero={mostrato} 
//                 colore="bg-secondary"
//                 textc="text-black"
//                 luce={true}     
//                 classe="text-8xl h-56 w-56"
//            ></Pallina>
//         </>
        
    
//     )
// }



import { Pallina } from './Pallina'
import { Buco } from './Buco'
import { DURATA_ESTRAZIONE } from '../useTombola'

export function NumeroEstratto({ numero, inEstrazione }) {
  const mostraPallina = inEstrazione || numero !== null
  const durata = { animationDuration: `${DURATA_ESTRAZIONE}ms` }

  return (
    <div class="relative h-56 w-56">
      {/* il posto vuoto, sempre sotto la pallina */}
      <Buco classe="absolute inset-0" />

      {mostraPallina && (
        <>
          <div
            class={
              'absolute inset-x-0 -bottom-4 mx-auto h-5 w-40 rounded-full bg-black/30 blur-sm ' +
              (inEstrazione ? 'animate-ombra' : '')
            }
            style={durata}
          />
          <Pallina
            numero={inEstrazione ? null : numero}
            colore="bg-secondary"
            textc="text-black"
            classe={
              'absolute inset-0 text-8xl shadow-2xl ' +
              (inEstrazione ? 'animate-cade' : '')
            }
            style={durata}
          />
        </>
      )}
    </div>
  )
}