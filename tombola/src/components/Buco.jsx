export function Buco({numero, classe=""}){
    return (
    
    <div 
    className={`flex items-center justify-center aspect-square rounded-full bg-black/25 font-black text-white/25 ${classe}`}
    style={{
        boxShadow:
          'inset 3px 5px 10px rgba(0,0,0,0.6), inset -2px -3px 5px rgba(255,255,255,0.15)',
        textShadow: '0 1px 1px rgba(255,255,255,0.25)',
    }}>
        {numero}


    
    </div>)
}


/*


<h1 className={`flex  aspect-square items-center rounded-full max-w-18 max-h-18 shadow inset-shadow justify-center border-3 bg-ball-temp border-ball-border-temp`}>{numero}</h1>

*/