import { NUMERI } from "../useTombola";
import { Blocco } from "./Blocco";
import { Cella } from "./Cella";

const BLOCCHI = Array.from({ length: 6 }, (_, i) => NUMERI.slice(i * 15, i * 15 + 15))


export function Tabellone({estratti}){
    return (
    <>
        <section class="col-span-7 flex min-h-0 items-center justify-center rounded-xl overflow-hidden bg-primary shadow-2xl p-8">

            <div class="grid aspect-square h-full w-full grid-cols-2 gap-10">
                { BLOCCHI.map((num, i) => (  
                    <Blocco numeri={num} key={i}/> 
                ))}
            </div>

        </section>
    </>);


}