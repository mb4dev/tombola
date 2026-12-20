
import { useEffect, useState } from "preact/hooks";
import { NUMERI } from "../useTombola";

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
        <div className={
            'relative flex h-56 w-56 items-center justify-center rounded-full bg-secondary shadow-2xl' + 
            (inEstrazione ? 'border' : 'animate-spin-y')}
            >
            <h1 className="text-8xl font-bold">{mostrato}</h1>
    </div>    
    
    )
}


