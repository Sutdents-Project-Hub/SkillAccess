import type { TaskId } from "../lib/practice"

export function Merchandise({ index, className }: { index: number; className?: string }) {
  return <svg className={className} viewBox="0 0 64 72" aria-hidden="true"><g transform="translate(32 36)"><Product index={index} /></g></svg>
}

function Product({ index }: { index: number }) {
  const colors = ["#9db5fa", "#ef9d8e", "#f7d286", "#eba0a1", "#efb179", "#d4b2ed"]
  const fill = colors[index]
  return <g stroke="#253d76" strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round">
    {index % 3 === 0 ? <>
      <path d="M-19-17l8-13h25l7 13v47h-40z" fill="#fff1d5"/>
      <path d="M-19-17h40m-32-13v13" fill="none"/>
      <rect x="-19" y="-7" width="40" height="25" fill={fill}/><circle cx="1" cy="5" r="6" fill="#fff1d5"/>
    </> : index % 3 === 1 ? <>
      <rect x="-19" y="-15" width="38" height="44" rx="8" fill={fill}/>
      <rect x="-20" y="-22" width="40" height="10" rx="3" fill="#f5d891"/>
      <rect x="-13" y="-2" width="26" height="20" rx="3" fill="#fff1d5"/><path d="M-5 8h10" />
    </> : <>
      <path d="M-7-22h14v10l9 12v25q0 5-5 5h-22q-5 0-5-5V0l9-12z" fill={fill}/>
      <rect x="-8" y="-28" width="16" height="8" rx="2" fill="#879ee9"/>
      <path d="M-16 6h32v14h-32z" fill="#fff1d5"/><path d="M-4 13h8" />
    </>}
  </g>
}

export function TaskArt({ task, className }: { task: TaskId; className?: string }) {
  const art = {
    pick: <>
      <g transform="translate(51 44) rotate(-10) scale(.75)"><Product index={0}/></g>
      <g transform="translate(77 52) rotate(12) scale(.65)"><Product index={1}/></g>
      <g transform="translate(100 44) rotate(12) scale(.68)"><Product index={2}/></g>
      <path d="M33 56h85l-11 40H46z" fill="#f3b192"/><path d="M34 55h83v10H34zm23 16 4 16m14-16v16m16-16-3 16m17-16-5 16" fill="#f3d687"/>
    </>,
    shelf: <>
      <path d="M34 24h89v67H34z" fill="#b9ccff"/><path d="M30 89h97v10H30z" fill="#f3d687"/>
      <g transform="translate(48 68) scale(.69)"><Product index={0}/></g>
      <g transform="translate(78 66) scale(.74)"><Product index={3}/></g>
      <g transform="translate(108 64) scale(.82)"><Product index={0}/></g>
    </>,
    stock: <>
      <path d="M29 53l54-13 45 19-54 15z" fill="#ffdfa6"/><path d="M29 53v34l45 16V74z" fill="#edb286"/><path d="M74 103l54-17V59L74 74z" fill="#e49b78"/>
      <g transform="translate(64 43) rotate(-8) scale(.63)"><Product index={4}/></g>
      <g transform="translate(92 43) rotate(11) scale(.69)"><Product index={5}/></g>
      <path d="M20 63l9-10 45 21-9 11zm54 11 54-15 10 12-55 15z" fill="#ffe0ad"/>
    </>,
    change: <>
      <path d="M49 46h72l14 40H37z" fill="#96aaf2"/><path d="M37 85h98v15H37z" fill="#6280df"/><path d="M76 88h20" />
      <path d="M68 28h46v28H68z" fill="#eadec7"/><path d="M75 35h32v13H75z" fill="#c9d9ff"/>
      <path d="M55 65h53m-57 8h64m-48-14-4 17m18-17v17m16-17 4 17" />
      <circle cx="38" cy="91" r="13" fill="#f6d180"/><circle cx="32" cy="82" r="11" fill="#ffe7ae"/><path d="M32 78v8" />
    </>,
    check: <>
      <path d="M100 59l20 5v30l-31 9-17-8V66z" fill="#edb28d"/><path d="M89 72v31m-17-37 17 6 31-8" fill="none"/>
      <g transform="rotate(-11 67 56)"><rect x="40" y="22" width="55" height="76" rx="5" fill="#91a6f2"/><path d="M47 30h41v60H47z" fill="#fff0d0"/><rect x="57" y="20" width="21" height="12" rx="3" fill="#f2bd90"/><path d="M53 46l3 4 5-7m-8 19 3 4 5-7m7-11h12m-12 16h12m-26 14h26" fill="none"/></g>
    </>,
  }
  return <svg className={className} viewBox="0 0 156 118" aria-hidden="true">
    <ellipse cx="79" cy="99" rx="58" ry="11" fill="#283f80" opacity=".1"/>
    <path d="M23 40v12m-6-6h12m103-13v12m-6-6h12" stroke="#7b91d2" strokeWidth="1.5" strokeLinecap="round"/>
    <circle cx="33" cy="23" r="2.5" fill="#a3b3df"/><circle cx="127" cy="51" r="2" fill="#a3b3df"/>
    <g stroke="#253d76" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">{art[task]}</g>
  </svg>
}
