import { Cella } from "./Cella";

interface BloccoProps {
    numeri : number[],
    estratti: number[]
}

export function Blocco({ numeri, estratti }: BloccoProps){
    return (<>
        <div className="grid grid-cols-5 grid-rows-3 gap-2">
            {numeri.map(n => (
                <Cella numero={n} estratto={estratti.includes(n)} key={n}/>
            ))}
        </div>
    </>)
}