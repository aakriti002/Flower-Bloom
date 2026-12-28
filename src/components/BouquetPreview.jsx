import Flower from './Flower'
import { wraps, ribbons, colourHex } from '../data/flowers'
// [horizontal spread, vertical spread] for each arrangement style
const spread = { 'Classic Round': [17, 15], Romantic: [15, 17], Wildflower: [23, 21], Minimalist: [22, 12], Elegant: [12, 23] }
export default function BouquetPreview({ bouquet }) {
  const list = Object.entries(bouquet.items).flatMap(([id, i]) => Array(i.qty).fill({ id, colour: i.colour }))
  const [sx, sy] = spread[bouquet.style]
  return (
    <svg viewBox="0 0 400 460" width="100%" role="img" aria-label="Your bouquet">
      <path d="M50 200 L200 450 L350 200 Q200 90 50 200Z" fill={wraps[bouquet.wrap]} />
      {list.map((f, n) => {
        // golden-angle spiral places the flowers evenly
        const d = Math.sqrt(n + 0.3), a = n * 2.4
        const jitter = bouquet.style === 'Wildflower' ? (n % 3) * 12 : 0
        const x = 200 + Math.cos(a) * d * sx, y = 175 + Math.sin(a) * d * sy - jitter
        return (<g key={n}>
          <path d={`M200 370 L${x} ${y}`} stroke="#5f7f52" strokeWidth="3" />
          <Flower x={x} y={y} r={f.id === "Baby's Breath" ? 18 : 28} colour={colourHex[f.colour]} petals={['Rose', 'Tulip', 'Lotus'].includes(f.id) ? 5 : 9} />
        </g>)
      })}
      <path d="M70 230 L200 450 L330 230 Q200 340 70 230Z" fill={wraps[bouquet.wrap]} stroke="#00000022" />
      <g fill={ribbons[bouquet.ribbon]} stroke="#00000033">
        <path d="M200 370 Q140 330 145 375 Q160 395 200 370 Q260 330 255 375 Q240 395 200 370Z" />
        <path d="M195 370 L165 430 L190 420 L200 375 L210 420 L235 430 L205 370Z" />
        <circle cx="200" cy="370" r="10" />
      </g>
    </svg>
  )
}
