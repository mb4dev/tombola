export function Pallina({
  numero,
  colore = 'bg-ball',
  textc = 'text-white',
  bordo = '',
  luce = true,
  classe = '',
  style,
}) {
  return (
    <div
      class={`relative aspect-square flex items-center justify-center rounded-full font-black ${textc} ${colore} ${bordo} ${classe}`}
      style={style}
    >
      {numero}

      {luce && (
        <div
          class="pointer-events-none absolute inset-0 rounded-full"
          style={{
            background:
              'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.55), transparent 40%, rgba(0,0,0,0.35) 100%)',
          }}
        />
      )}
    </div>
  )
}