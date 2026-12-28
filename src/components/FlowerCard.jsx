import Flower from './Flower'
import Button from './Button'
import { useBouquet } from '../context/BouquetContext'
import { colourHex } from '../data/flowers'
export default function FlowerCard({ flower }) {
  const { bouquet, changeQty } = useBouquet()
  const qty = bouquet.items[flower.id]?.qty || 0
  return (
    <div className="card text-center">
      <svg viewBox="-50 -50 100 100" className="mx-auto h-28" role="img" aria-label={flower.name}><Flower colour={colourHex[flower.colours[0]]} r={45} petals={8} /></svg>
      <h3>{flower.emoji} {flower.name}</h3>
      <p>{flower.meaning}</p>
      <p className="text-sm">Occasions: {flower.occasions}</p>
      <p className="mb-3 text-sm">Colours: {flower.colours.join(', ')}</p>
      <Button onClick={() => changeQty(flower.id, 1)}>Add to Bouquet{qty > 0 && ` (${qty})`}</Button>
    </div>
  )
}
