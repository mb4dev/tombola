interface PulsanteProps {
    children: preact.ComponentChildren;
    onClick: () => void;
    disabled?: boolean;
    classe?: string;
    colore? : string
    testo? : string
}



export function Pulsante({
  children,
  onClick,
  disabled = false,
  colore = 'bg-secondary',
  testo = 'text-text-dark',
  classe = 'w-full',
} : PulsanteProps) {
  return (
    <button
      disabled={disabled}
      class={`rounded-lg py-4 text-2xl font-bold transition ${colore} ${testo} ${classe} ${
        disabled ? 'opacity-50' : 'hover:scale-105'
      }`}
      onClick={(e) => {
        e.currentTarget.blur() 
        onClick()
      }}
    >
      {children}
    </button>
  )
}