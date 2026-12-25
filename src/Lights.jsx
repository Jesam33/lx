// Out-of-focus tree lights. Gradients rather than blur filters, so phones stay smooth.
const spots = Array.from({ length: 16 }, (_, i) => {
  const r = n => { const x = Math.sin((i + 1) * n) * 43758.5453; return x - Math.floor(x) }
  return {
    left: `${r(12.98) * 100}%`,
    top: `${r(78.23) * 100}%`,
    width: 50 + r(37.71) * 120,
    '--o': 0.1 + r(93.98) * 0.22,
    animationDelay: `${-r(5.13) * 9}s`,
  }
})

export default function Lights() {
  return <div className="lights" aria-hidden="true">{spots.map((style, i) => <i key={i} style={style} />)}</div>
}
