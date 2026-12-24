import { useEffect, useMemo, useRef, useState } from "preact/hooks";
import { StorageService } from "../services/storage";
import { BingoController, BingoState, PartitaDto } from "../types";
import { DURATA_ESTRAZIONE, NUMERI } from "../constants";
import { isGameOver, newGame } from "../functions";


export function useBingo(storage: StorageService) : BingoController{
    const [state, setState] = useState<BingoState>(newGame())

    const lock = useRef<boolean>(false)
    const initialized = useRef<boolean>(false);

    const disponibili : number[] = useMemo(() => {
        console.log("ricalcolo disponibili")
        return NUMERI.filter(n => !state.estratti.includes(n))
    }, [state.estratti])

    useEffect(() => {
        async function init() {
            try {
                const p = await storage.carica();

                if (!p.terminata) {
                    setState({
                        id: p.id,
                        estratti: p.estratti,
                        corrente: p.estratti.at(-1) ?? null,
                        inEstrazione: false
                    });
                } else {
                    setState(newGame());
                }

            } catch {
                setState(newGame());
            } finally {
                initialized.current = true;
            }
        }

        init();

    }, [storage]);

    useEffect(() => {

        if (!initialized.current ) return;
        console.log("salvataggio")
        
        let dto : PartitaDto = {
            id : state.id,
            estratti: state.estratti,
            terminata: isGameOver(state.estratti)
        };
        storage.salva(dto).catch((err) => {
            console.log(err)
        })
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