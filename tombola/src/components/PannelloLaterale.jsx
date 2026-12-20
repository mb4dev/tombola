import { NumeroEstratto } from "./NumeroEstratto";


export function PannelloLaterale(){

    return (<>
    <section className="col-span-5 flex min-h-0 items-center justify-center bg-primary rounded-2xl shadow-2xl">

        <div className="col-span-3 ">
            <NumeroEstratto numero={5} inEstrazione={true}/>
        </div>
    </section>
    </>);
}