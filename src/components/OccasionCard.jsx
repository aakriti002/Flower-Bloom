import { Link } from 'react-router-dom'
import { useBouquet } from '../context/BouquetContext'
export default function OccasionCard({ name, emoji, colour }) {
  const { update } = useBouquet()
  return <Link to="/create" onClick={() => update({ occasion: name })} className={`rounded-3xl p-8 text-center transition hover:scale-105 ${colour}`}><span className="text-4xl">{emoji}</span><h3>{name}</h3></Link>
}
