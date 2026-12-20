import { useRef, useState } from "preact/hooks";

export const NUMERI = Array.from({ length: 90 }, (_, i) => i + 1);
export const DURATA_ESTRAZIONE = 1500;

export function useTombola(){
    const [estratti, setEstratti] = useState([]);
    const [corrente, setCorrente] = useState(null);
    const [inEstrazione, setInEstrazione] = useState(false);
    //const [precedente, setPrecedente] = useState([]);

    const occupato = useRef(false);

    function estrai(){
        if (occupato.current) return; 
        
        const disponibili = NUMERI.filter((n) => !estratti.includes(n))        

        if (disponibili.length === 0) return 

        occupato.current = true;
        setInEstrazione(true);

        const random = Math.floor(Math.random() * disponibili.length)
        const n = disponibili[random];

        setTimeout(() => {
             
            setCorrente(n);
            setInEstrazione(false);

            setTimeout(()=> {
                setEstratti((prima) => [...prima, n])
                occupato.current = false;
            }, DURATA_ESTRAZIONE / 3)
        }, DURATA_ESTRAZIONE);

    }

    function reset(){
        setEstratti([]);
        setCorrente(null);
        setPrecedente(null);
    }

    return { estratti, corrente, inEstrazione, estrai }
}




