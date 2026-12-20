import { PannelloLaterale } from './components/PannelloLaterale';
import { Tabellone } from './components/Tabellone';
import { useTombola } from './useTombola';


export function App() {
  const { estrai, reset, corrente, precedente, estratti } = useTombola()
  return (
    <>
      <div class="grid h-dvh grid-cols-12 gap-8 p-12 overflow-hidden">
        <Tabellone estratti={estratti}/>
        <PannelloLaterale/>
      </div>
    </>
  );
}
