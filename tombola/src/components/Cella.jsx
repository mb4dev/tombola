export function Cella({numero, estratto}){
    return (<>
        <h1 className={`flex  aspect-square items-center rounded-full max-w-18 max-h-18 shadow-2xl justify-center border-3 ${estratto ? 'bg-ball-temp border-ball-border-temp' : ''}`}>{numero}</h1>
    </>)
}