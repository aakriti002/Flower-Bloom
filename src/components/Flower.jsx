// One flower drawn with SVG, so it can take any colour
export default function Flower({ colour, x = 0, y = 0, r = 30, petals = 6 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: petals }, (_, i) => (
        <ellipse key={i} cy={-r * 0.55} rx={r * 0.38} ry={r * 0.6} fill={colour} stroke="#00000022" transform={`rotate(${(i * 360) / petals})`} />
      ))}
      <circle r={r * 0.28} fill="#e9a32b" />
    </g>
  )
}
