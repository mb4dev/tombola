import { PREMI } from "../constants";
import { Premio } from "../types";

export interface PremiProps{
    premi: Premio[],
    onPremioClick: (p: Premio) => void
    onPremioRightClick: (p: Premio) => void
}


export function Premi({ premi, onPremioClick, onPremioRightClick }: PremiProps) {

    return (
        <div className="flex gap-1 justify-center items-center">

            {PREMI.map(p => {

                const assegnato = premi.includes(p) ?? false;

                return (
                    <button
                        key={p}
                        onClick={() => onPremioClick(p)}
                        onContextMenu={(e) => {
                            e.preventDefault()
                            onPremioRightClick(p)
                        }}
                        className={`
                            rounded-lg
                            px-4
                            py-2
                            font-bold
                            transition
                            bg-secondary text-black
                            ${
                                assegnato
                                ? "opacity-50 bg-gray-400"
                                : "hover:scale-105"
                            }
                        `}
                    >
                        {p}
                    </button>
                );
            })}

        </div>
    );
}