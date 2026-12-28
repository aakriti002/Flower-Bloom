import BouquetPreview from '../components/BouquetPreview'
import Button from '../components/Button'
import { useBouquet } from '../context/BouquetContext'
import { flowers, wraps, ribbons, styles } from '../data/flowers'
const pick = (list) => list[Math.floor(Math.random() * list.length)]

export default function BouquetBuilder() {
  const { bouquet, update, changeQty, setColour, total } = useBouquet()
  const random = () => {
    const chosen = [...flowers].sort(() => Math.random() - 0.5).slice(0, 4)
    const items = Object.fromEntries(chosen.map((f) => [f.id, { qty: pick([1, 2, 3]), colour: pick(f.colours) }]))
    update({ items, wrap: pick(Object.keys(wraps)), ribbon: pick(Object.keys(ribbons)), style: pick(styles) })
  }
  const choices = (title, options, key) => (<>
    <h2>{title}</h2>
    <div className="flex flex-wrap gap-2">{options.map((o) => (
      <button key={o} className={`chip ${bouquet[key] === o ? 'on' : ''}`} onClick={() => update({ [key]: o })}>
        {key !== 'style' && <span className="mr-2 inline-block h-3 w-3 rounded-full border" style={{ background: (key === 'wrap' ? wraps : ribbons)[o] }} />}{o}
      </button>))}</div>
  </>)
  return (<>
    <h1>Create your bouquet</h1>
    <div className="grid gap-6 lg:grid-cols-2">
      <div>
        <h2>1 and 2. Flowers and colours</h2>
        <div className="max-h-96 space-y-2 overflow-y-auto">{flowers.map((f) => {
          const item = bouquet.items[f.id]
          return (<div key={f.id} className="card flex flex-wrap items-center gap-3 !p-3">
            <span className="flex-1">{f.emoji} {f.name}</span>
            {item && <select aria-label={`${f.name} colour`} className="chip" value={item.colour} onChange={(e) => setColour(f.id, e.target.value)}>{f.colours.map((c) => <option key={c}>{c}</option>)}</select>}
            <button aria-label={`Fewer ${f.name}`} className="chip" disabled={!item} onClick={() => changeQty(f.id, -1)}>−</button>
            <b>{item?.qty || 0}</b>
            <button aria-label={`More ${f.name}`} className="chip" onClick={() => changeQty(f.id, 1)}>+</button>
            {item && <button className="text-rose underline" onClick={() => changeQty(f.id, -item.qty)}>Remove</button>}
          </div>)
        })}</div>
        {choices('3. Wrapping paper', Object.keys(wraps), 'wrap')}
        {choices('4. Ribbon', Object.keys(ribbons), 'ribbon')}
        {choices('5. Arrangement', styles, 'style')}
      </div>
      <div className="card self-start lg:sticky lg:top-4">
        <h2 className="!mt-0">6. Live preview</h2>
        <BouquetPreview bouquet={bouquet} />
        <p>{total} flowers: {Object.entries(bouquet.items).map(([id, i]) => `${i.qty} ${i.colour} ${id}`).join(', ') || 'none yet'}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button soft onClick={() => update({ items: {}, wrap: 'Classic cream', ribbon: 'Pink satin', style: 'Classic Round' })}>Reset Bouquet</Button>
          <Button soft onClick={random}>Random Bouquet</Button>
          {total ? <Button to="/message">Continue</Button> : <Button disabled>Continue</Button>}
        </div>
      </div>
    </div>
  </>)
}
