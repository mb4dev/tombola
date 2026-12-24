
import { Pallina } from './Pallina'
import { Buco } from './Buco'
import { BallSize, DURATA_ESTRAZIONE } from '../constants'

interface NumeroEstrattoProps {
    numero : number | null,
    inEstrazione : boolean
}

export function NumeroEstratto({ numero, inEstrazione } : NumeroEstrattoProps) {
  const mostraPallina = inEstrazione || numero !== null
  const durata = { animationDuration: `${DURATA_ESTRAZIONE}ms` }

  return (
    <div class="relative h-56 w-56">
      <Buco size={BallSize.grande} classe="absolute inset-0" />

      {mostraPallina && (
        <>
          <div
            class={
              'absolute inset-x-0 -bottom-4 mx-auto h-5 w-40 rounded-full bg-black/30 blur-sm ' +
              (inEstrazione ? 'animate-ombra' : '')
            }
            style={durata}
          />
          
          <Pallina size={BallSize.grande} numero={inEstrazione ? null : numero} classe={'absolute inset-0 shadow-2xl '  +
              (inEstrazione ? 'animate-cade' : '')} style={durata}/>
        </>
      )}
    </div>
  )
}