import { useRef, useState } from 'react'
import html2canvas from 'html2canvas'
import BouquetPreview from '../components/BouquetPreview'
import MessageCard from '../components/MessageCard'
import Button from '../components/Button'
import { useBouquet } from '../context/BouquetContext'

export default function FinalPreview() {
  const { bouquet, update, total, saved, storeCreations } = useBouquet()
  const ref = useRef()
  const [status, setStatus] = useState('')
  if (!total) return <div className="card text-center"><p>Your bouquet is empty.</p><Button to="/create">Create one</Button></div>

  const flowerList = Object.entries(bouquet.items).map(([id, i]) => `${i.qty} ${i.colour} ${id}`).join(', ')
  const text = `A bouquet for ${bouquet.to} (${flowerList}).\n\n${bouquet.message}\n\nWith love, ${bouquet.from}`
  const download = async () => {
    try {
      const canvas = await html2canvas(ref.current, { scale: 2 })
      const link = document.createElement('a')
      link.download = 'bloom-and-send.png'
      link.href = canvas.toDataURL('image/png')
      link.click()
    } catch { setStatus('Download failed. Please try again.') }
  }
  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: 'Bloom & Send', text })
      else { await navigator.clipboard.writeText(text); setStatus('Message copied. Paste it anywhere.') }
    } catch (e) { if (e.name !== 'AbortError') setStatus('Sharing is not available. Use Download instead.') }
  }
  const keep = () => {
    const id = bouquet.id || Date.now()
    const item = { ...bouquet, id, date: new Date().toLocaleDateString() }
    const ok = storeCreations([item, ...saved.filter((s) => s.id !== id)])
    if (ok) update({ id })
    setStatus(ok ? 'Saved to My Creations.' : 'Could not save in this browser.')
  }
  return (<>
    <h1>Your bouquet</h1>
    <div ref={ref} className="mx-auto max-w-md space-y-3 bg-cream p-5">
      <BouquetPreview bouquet={bouquet} />
      <MessageCard bouquet={bouquet} />
      <p className="text-center text-sm">{flowerList}. {bouquet.wrap} wrap, {bouquet.ribbon} ribbon, {bouquet.style} style. {bouquet.card} card.</p>
    </div>
    <div className="mt-5 flex flex-wrap justify-center gap-3">
      <Button soft to="/create">Edit Bouquet</Button>
      <Button soft to="/message">Edit Message</Button>
      <Button onClick={keep}>Save Bouquet</Button>
      <Button onClick={download}>Download Bouquet</Button>
      <Button onClick={share}>Share Bouquet</Button>
    </div>
    <p className="mt-3 text-center" role="status">{status}</p>
  </>)
}
