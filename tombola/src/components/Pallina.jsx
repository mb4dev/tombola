export function Pallina({ numero, colore = 'bg-ball', classe = '', style }) {
  return (
    <div
      class={`relative flex items-center justify-center rounded-full font-black text-white ${colore} ${classe}`}
      style={style}
    >
      {numero}
      <div
        class="pointer-events-none absolute inset-0 rounded-full"
        style={{
          background:
            'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.55), transparent 40%, rgba(0,0,0,0.35) 100%)',
        }}
      />
    </div>
  )
}