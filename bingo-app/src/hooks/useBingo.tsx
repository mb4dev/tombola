import { useEffect, useMemo, useRef, useState } from "preact/hooks";
import { StorageService } from "../services/storage";
import { BingoController, BingoState, Premio } from "../types";
import { DURATA_ESTRAZIONE, NUMERI } from "../constants";
import { fromPartitaDto, newGame, toPartitaDTO } from "../functions";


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
                const loaded = await storage.carica();
                if (!loaded.terminata) {
                    const s = fromPartitaDto(loaded, newGame)
                    setState(s);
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
        const dto = toPartitaDTO(state);
        
        storage.salva(dto).catch((err) => {
            console.log(err)
        })
    }, [state.estratti, state.premi])
    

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

    function assegnaPremio(premio: Premio){
        setState(old => {
            if (old.premi.includes(premio)) return old;

            return {
                ...old, 
                premi : [
                    ...old.premi,
                    premio
                ]
            };
        })
    }

    function resetPremio(premio: Premio) {
        setState(old => ({
            ...old,
            premi: old.premi.filter(p => p !== premio)
        }));
    }

    return {
        state: state, 
        actions: {
            estrai: estrai,
            reset: reset,
            assegnaPremio: assegnaPremio,
            resetPremio: resetPremio
    }}
}