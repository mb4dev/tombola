
import { useEffect, useState } from "preact/hooks";
import { NUMERI } from "../useTombola";
import { Pallina } from "./Pallina";

export function NumeroEstratto({ numero, inEstrazione }){

    const [casuale, setCasuale] = useState(null);

    useEffect
    (() => {
        if (!inEstrazione) return;

        const timerId = setInterval(() => {
            setCasuale(NUMERI[Math.floor(Math.random() * NUMERI.length)])
        }, 80)

        return () => clearInterval(timerId);
    }, [inEstrazione])

    const mostrato = inEstrazione ? casuale : numero

    return (
        <>
              <Pallina 
                numero={mostrato} 
                colore="bg-secondary"
                textc="text-black"
                luce={true}     
                classe="text-8xl h-56 w-56"
           ></Pallina>
        </>
        
    
    )
}


