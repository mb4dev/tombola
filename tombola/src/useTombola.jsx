import { useState } from "preact/hooks";

export const NUMERI = Array.from({ length: 90 }, (_, i) => i + 1);

export function useTombola(){
    const [estratti, setEstratti] = useState([]);
    const [corrente, setCorrente] = useState([]);
    const [precedente, setPrecedente] = useState([]);

    function estrai(){
        const disponibili = NUMERI.filter((n) => !estratti.includes(n))        

        const random = Math.floor(Math.random() * disponibili.length)
        const n = disponibili[random];
        setPrecedente(corrente);
        setCorrente(n);
        setEstratti([...estratti, n]);

    }

    function reset(){
        setEstratti([]);
        setCorrente(null);
        setPrecedente(null);
    }

    return { estrai, reset, corrente, precedente, estratti }
}




