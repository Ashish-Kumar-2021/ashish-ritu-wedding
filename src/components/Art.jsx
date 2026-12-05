/* All artwork is drawn here in SVG, so it is original, sharp on every screen and tiny to load. */
const range = (n) => Array.from({ length: n }, (_, i) => i)
const noise = (i) => { const v = Math.sin(i * 91.7 + 13.1) * 43758.5453; return v - Math.floor(v) }

function Flower({ x, y, r, c, core = '#f6c945', n = 8 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {range(n).map((i) => <ellipse key={i} cy={-r * .55} rx={r * .34} ry={r * .55} fill={c} transform={`rotate(${(360 / n) * i})`} stroke="#00000018" />)}
      <circle r={r * .28} fill={core} />
    </g>
  )
}
const Marigold = ({ x, y, r, c = '#ee8b17' }) => (
  <g><circle cx={x} cy={y} r={r} fill={c} /><Flower x={x} y={y} r={r * .85} c="#f7ab22" core={c} n={10} /></g>
)
const Leaf = ({ x, y, l, a, c = '#5d7a3a' }) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <path d={`M0 0C${l * .22} ${-l * .3} ${l * .7} ${-l * .24} ${l} 0C${l * .7} ${l * .24} ${l * .22} ${l * .3} 0 0Z`} fill={c} />
    <path d={`M0 0H${l * .9}`} stroke="#e9e6bd" strokeWidth=".8" opacity=".6" />
  </g>
)

/* scalloped palace arch with hanging bells and marigold strings */
export function BellArch() {
  const Bell = ({ x, y }) => (
    <g className="swing" style={{ transformOrigin: `${x}px 0px` }}>
      <path d={`M${x} 0V${y}`} stroke="#a8822f" strokeWidth="1.2" />
      <path d={`M${x - 14} ${y + 28}C${x - 10} ${y + 22} ${x - 11} ${y} ${x} ${y}S${x + 10} ${y + 22} ${x + 14} ${y + 28}Z`} fill="url(#brass)" />
      <circle cx={x} cy={y + 32} r="3.500" fill="#8a6420" />
    </g>
  )
  return (
    <svg className="art top" viewBox="0 0 360 170" aria-hidden="true">
      <defs><linearGradient id="brass"><stop stopColor="#8a6420" /><stop offset=".45" stopColor="#f3d98e" /><stop offset="1" stopColor="#9a7228" /></linearGradient></defs>
      <path d="M0 0H360V120Q338 116 340 94Q316 98 312 74Q288 82 278 56Q252 66 236 40Q206 48 180 18Q154 48 124 40Q108 66 82 56Q72 82 48 74Q44 98 20 94Q22 116 0 120Z" fill="#efe0b8" opacity=".55" />
      <path d="M0 120Q22 116 20 94Q44 98 48 74Q72 82 82 56Q108 66 124 40Q154 48 180 18Q206 48 236 40Q252 66 278 56Q288 82 312 74Q316 98 340 94Q338 116 360 120" fill="none" stroke="#b08d3c" strokeWidth="2" />
      {[12, 30, 330, 348].map((x, k) => (
        <g key={x} className="swing" style={{ transformOrigin: `${x}px 0px`, animationDelay: `${-k}s` }}>
          {range(k === 0 || k === 3 ? 13 : 10).map((i) => <circle key={i} cx={x} cy={4 + i * 10} r="5.500" fill={i % 4 === 3 ? '#c9356a' : i % 2 ? '#f7ab22' : '#ee7f17'} />)}
        </g>
      ))}
      <Bell x={58} y={52} /><Bell x={302} y={52} /><Bell x={96} y={30} /><Bell x={264} y={30} />
    </svg>
  )
}

/* chhatri pavilion in a garden of leaves and lotus */
export function Garden() {
  const pavilion = (x, s, k) => (
    <g key={k} transform={`translate(${x} 190) scale(${s})`} fill="#f6ecd0" stroke="#a8862f" strokeWidth="1.200">
      <path d="M-46 -92C-54 -128 -12 -126 0 -152C12 -126 54 -128 46 -92Z" fill="#e7d3a0" />
      <path d="M0 -152V-166" /><circle cy="-168" r="3" />
      <path d="M-52 -92H52V-82H-52Z" />
      {[-44, -16, 12, 40].map((p) => <rect key={p} x={p} y="-82" width="5" height="62" />)}
      {[-39, -11, 17].map((p) => <path key={p} d={`M${p} -66q11.500 -24 23 0`} fill="none" />)}
      <path d="M-54 -20H54V0H-54Z" />
    </g>
  )
  return (
    <svg className="art bottom" viewBox="0 0 360 200" aria-hidden="true">
      {pavilion(288, .95, 'a')}{pavilion(62, .6, 'b')}
      {range(70).map((i) => {
        const x = noise(i) * 380 - 10
        const edge = Math.abs(x - 180) / 180
        return <Leaf key={i} x={x} y={202} l={24 + noise(i + 100) * 34 + edge * 36} a={-90 + (noise(i + 200) - .5) * 130} c={['#4f6b2f', '#6f8a45', '#87a05a', '#3f5a2c'][i % 4]} />
      })}
      {[[26, 168, 17], [74, 184, 13], [128, 190, 10], [236, 190, 11], [292, 178, 15], [340, 162, 18]].map(([x, y, r], i) => (
        <Flower key={i} x={x} y={y} r={r} c={i % 2 ? '#e8849c' : '#d4546f'} n={11} />
      ))}
      {[[52, 152, 7], [316, 190, 9], [160, 196, 6], [206, 195, 7]].map(([x, y, r], i) => <Marigold key={i} x={x} y={y} r={r} />)}
    </svg>
  )
}

/* broad banana leaves for the scroll card */
export function BananaLeaves() {
  const frond = (a, l, c, k) => (
    <g key={k} transform={`rotate(${a})`}>
      <path d={`M0 0C${l * .2} ${-l * .24} ${l * .75} ${-l * .22} ${l} 0C${l * .75} ${l * .16} ${l * .25} ${l * .2} 0 0Z`} fill={c} />
      <path d={`M0 0Q${l * .5} -4 ${l * .96} 0`} stroke="#d8dfa0" strokeWidth="2" fill="none" />
      {range(9).map((i) => <path key={i} d={`M${l * (.1 + i * .09)} -2l${l * .09} ${-l * .1}M${l * (.1 + i * .09)} -2l${l * .09} ${l * .08}`} stroke="#d8dfa0" strokeWidth=".7" opacity=".6" />)}
    </g>
  )
  const clump = <>{frond(-82, 150, '#44662b', 1)}{frond(-52, 165, '#5b8136', 2)}{frond(-22, 140, '#375723', 3)}{frond(-5, 110, '#6d9142', 4)}</>
  return (
    <svg className="art bottom" viewBox="0 0 360 180" aria-hidden="true">
      <g transform="translate(-8 188)">{clump}</g>
      <g transform="translate(368 188) scale(-1 1)">{clump}</g>
      <Marigold x={70} y={166} r={9} /><Marigold x={298} y={170} r={11} /><Marigold x={92} y={176} r={6} />
    </svg>
  )
}

/* flower sprays for two opposite corners */
export function Corners() {
  const spray = (
    <svg viewBox="0 0 160 160" aria-hidden="true">
      {[[0, 150, 8], [0, 100, 40], [0, 95, 66], [0, 140, 24], [0, 70, 90], [10, 60, -4]].map(([y, l, a], i) => <Leaf key={i} x={0} y={y} l={l} a={a} c={i % 2 ? '#7d9152' : '#59713a'} />)}
      <Flower x={30} y={32} r={34} c="#b8506b" n={7} /><Flower x={84} y={22} r={21} c="#df8fa0" n={6} /><Flower x={22} y={86} r={22} c="#6b5a8e" n={6} />
      <Marigold x={66} y={60} r={10} /><circle cx="116" cy="34" r="4" fill="#e9b52b" /><circle cx="44" cy="120" r="4" fill="#e9b52b" />
    </svg>
  )
  return <><div className="art corner tr">{spray}</div><div className="art corner bl">{spray}</div></>
}

export function OmEmblem() {
  return (
    <svg viewBox="0 0 240 240" className="om-emblem" aria-hidden="true">
      <circle cx="120" cy="104" r="86" fill="#fff3cf" opacity=".7" />
      {[86, 94].map((r) => <circle key={r} cx="120" cy="104" r={r} fill="none" stroke="#b08d3c" />)}
      {range(36).map((i) => <circle key={i} cx="120" cy="14" r="2.500" fill="#b08d3c" transform={`rotate(${i * 10} 120 104)`} />)}
      <text x="120" y="136" textAnchor="middle" fontSize="96" fill="#8c2b25" fontFamily="'Tiro Devanagari Sanskrit', serif">ॐ</text>
      <g fill="#d9627f" stroke="#a83a5a">
        {[-76, -50, -25, 0, 25, 50, 76].map((a) => <path key={a} d="M0 0C-17 -18 -13 -40 0 -54C13 -40 17 -18 0 0Z" transform={`translate(120 226) rotate(${a})`} fill={Math.abs(a) % 50 ? '#e8849c' : '#d4546f'} />)}
      </g>
    </svg>
  )
}

export function Monogram({ a, b }) {
  return (
    <svg viewBox="0 0 100 100" className="monogram" role="img" aria-label={`${a} and ${b}`}>
      <circle cx="50" cy="50" r="46" fill="none" stroke="#b08d3c" strokeWidth="1.500" /><circle cx="50" cy="50" r="41" fill="none" stroke="#b08d3c" strokeDasharray="1 4" />
      <g fontFamily="'Cinzel Decorative', Georgia, serif" textAnchor="middle" fill="#3b3a1f">
        <text x="31" y="60" fontSize="32">{a[0]}</text><text x="50" y="57" fontSize="14" fill="#b08d3c">&amp;</text><text x="70" y="60" fontSize="32">{b[0]}</text>
      </g>
    </svg>
  )
}

/* decoration for one event card, chosen by its icon key */
export function EventArt({ kind }) {
  const palette = {
    tilak: ['#d9541e', '#f2a93b'],
    rings: ['#e9c46a', '#7fc4b5'],
    mehendi: ['#f2c14e', '#b5c97a'],
    haldi: ['#ee8b17', '#f7c325'],
    wedding: ['#e0566a', '#f2b33d'],
    reception: ['#f3d98b', '#9bb7e8'],
  }[kind] || ['#ee8b17', '#f7c325']
  const night = kind === 'reception' || kind === 'rings' || kind === 'mehendi'
  const leafColor = (i) => {
    if (kind === 'mehendi') return i % 2 ? '#7f9946' : '#4a5e22'
    if (night) return '#244f47'
    return i % 2 ? '#718b45' : '#4f6b2f'
  }
  return (
    <svg className="event-art" viewBox="0 0 180 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {[0, 1, 2].map((s) => range(11).map((i) => {
        const x = s * 60 + i * 6
        const y = 8 + Math.sin((i / 10) * Math.PI) * 30
        return <circle key={`${s}-${i}`} cx={x} cy={y} r="4.500" fill={palette[i % 2]} />
      }))}
      {[0, 60, 120, 180].map((x, i) => <g key={x}>{range(i % 3 ? 4 : 7).map((j) => <circle key={j} cx={x} cy={14 + j * 9} r="3.500" fill={palette[j % 2]} />)}</g>)}
      {night && range(34).map((i) => <circle key={i} cx={noise(i) * 180} cy={50 + noise(i + 50) * 200} r={noise(i + 9) * 1.4 + .3} fill="#fff4c8" />)}
      {range(26).map((i) => <Leaf key={i} x={i < 13 ? -4 : 184} y={322} l={26 + noise(i) * 46} a={i < 13 ? -92 + noise(i + 3) * 88 : -88 - noise(i + 3) * 88} c={leafColor(i)} />)}
      {[[16, 300, 17], [46, 312, 11], [166, 296, 18], [134, 312, 12]].map(([x, y, r], i) => <Flower key={i} x={x} y={y} r={r} c={palette[i % 2]} core="#8c2b25" />)}
      {[74, 90, 106].map((x, i) => (
        <g key={x} transform={`translate(${x} ${306 - (i === 1 ? 4 : 0)})`}>
          <path className="flame" d="M0 -17q7 9 0 14q-7 -5 0 -14z" fill="#ffb52e" /><path d="M-9 -2H9Q6 6 0 6T-9 -2Z" fill="#a8541f" stroke="#e9c46a" />
        </g>
      ))}
    </svg>
  )
}