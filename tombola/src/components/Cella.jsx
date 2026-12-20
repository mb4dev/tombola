import { Buco } from "./Buco";
import { Pallina } from "./Pallina";

export function Cella({numero, estratto}){
    return (<>
        {
            estratto ? 
            <Pallina 
                numero={numero} 
                colore="bg-secondary"
                textc="text-black"
                luce={true}     
                classe="max-w-18 animate-scende"
           ></Pallina> : 

           <Buco numero={numero} classe="max-w-18"/>

    }
    </>)
}