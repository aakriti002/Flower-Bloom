import { useNavigate } from 'react-router-dom'
import BouquetPreview from '../components/BouquetPreview'
import Button from '../components/Button'
import { useBouquet } from '../context/BouquetContext'
export default function MyCreations() {
  const { saved, storeCreations, setBouquet } = useBouquet()
  const navigate = useNavigate()
  const open = (item) => { setBouquet(item); navigate('/preview') }
  return (<>
    <h1>My creations</h1>
    {saved.length === 0 && <div className="card text-center"><p className="text-5xl">💐</p><p className="mb-4">No bouquets saved yet.</p><Button to="/create">Create your first</Button></div>}
    <div className="grid-cards">{saved.map((s) => (
      <div key={s.id} className="card text-center">
        <BouquetPreview bouquet={s} />
        <p>For {s.to} · {s.occasion} · {s.date}</p>
        <div className="mt-2 flex justify-center gap-2">
          <Button onClick={() => open(s)}>Open</Button>
          <Button soft onClick={() => storeCreations(saved.filter((x) => x.id !== s.id))}>Delete</Button>
        </div>
      </div>))}</div>
  </>)
}
