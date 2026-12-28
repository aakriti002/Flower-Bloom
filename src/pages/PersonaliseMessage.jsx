import MessageCard from '../components/MessageCard'
import Button from '../components/Button'
import { useBouquet } from '../context/BouquetContext'
import { messages, cards } from '../data/messages'
export default function PersonaliseMessage() {
  const { bouquet, update } = useBouquet()
  const input = (key, label, max) => <label className="block">{label}<input className="field" maxLength={max} value={bouquet[key]} onChange={(e) => update({ [key]: e.target.value })} /></label>
  const ready = bouquet.to.trim() && bouquet.from.trim() && bouquet.message.trim()
  return (<>
    <h1>Make it personal</h1>
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-3">
        {input('to', "Recipient's name", 30)}
        {input('from', "Sender's name", 30)}
        <label className="block">Occasion<select className="field" value={bouquet.occasion} onChange={(e) => update({ occasion: e.target.value })}>{Object.keys(messages).map((o) => <option key={o}>{o}</option>)}</select></label>
        {messages[bouquet.occasion].map((m) => <button key={m} className="chip block text-left" onClick={() => update({ message: m })}>{m}</button>)}
        <label className="block">Message<textarea className="field" rows="4" maxLength={200} value={bouquet.message} onChange={(e) => update({ message: e.target.value })} /></label>
        <p className="text-sm">{bouquet.message.length}/200</p>
        <div className="flex flex-wrap gap-2">{Object.keys(cards).map((c) => <button key={c} className={`chip ${bouquet.card === c ? 'on' : ''}`} onClick={() => update({ card: c })}>{c}</button>)}</div>
      </div>
      <div className="space-y-4">
        <MessageCard bouquet={bouquet} />
        {ready ? <Button to="/preview">See final preview</Button> : <p>Fill in both names and a message to continue.</p>}
      </div>
    </div>
  </>)
}
