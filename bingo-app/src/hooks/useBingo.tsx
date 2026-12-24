import { useEffect, useMemo, useRef, useState } from "preact/hooks";
import { StorageService } from "../services/storage";
import { BingoController, BingoState, PartitaDto } from "../types";
import { DURATA_ESTRAZIONE, NUMERI } from "../constants";
import { newGame } from "../functions";


export function useBingo(storage: StorageService) : BingoController{
    const [state, setState] = useState<BingoState>(newGame())

    useEffect(() => {
        console.log("salvataggio")
        
        let dto : PartitaDto = {
            id : state.id,
            estratti: state.estratti
        };
        storage.salva(dto).catch((err) => {
            console.log(err)
        })
    }, [state.estratti])
    const lock = useRef<boolean>(false)

    const disponibili : number[] = useMemo(() => {
        console.log("ricalcolo disponibili")
        return NUMERI.filter(n => !state.estratti.includes(n))
    }, [state.estratti])
    

    function estrai() : void {
        if (lock.current || disponibili.length === 0) return;

        lock.current = true;

        setState((old) => ({
            ...old,
            inEstrazione: true,
        }));


        const random = Math.floor(Math.random() * disponibili.length)
        const n = disponibili[random];

        setTimeout(() => {
            
            setState((old) => ({
                ...old,
                corrente: n,    
                inEstrazione: false,
                estratti: [...old.estratti, n],
            }));

            lock.current = false;
        }, DURATA_ESTRAZIONE);    
    }

    function reset(){
        if(lock.current) return
        setState(newGame())
    }

    return {
        state: state, 
        actions: {
            estrai: estrai,
            reset: reset
    }}
}