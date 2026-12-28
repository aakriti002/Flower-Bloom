import { cards } from '../data/messages'
export default function MessageCard({ bouquet }) {
  const [background, color] = cards[bouquet.card]
  return (
    <div className="whitespace-pre-wrap break-words rounded-3xl p-6 text-center" style={{ background, color }}>
      <p>🌸 {bouquet.occasion}</p>
      <p className="font-script text-3xl">Dear {bouquet.to || 'friend'},</p>
      <p className="my-3">{bouquet.message || 'Your message will appear here.'}</p>
      <p>With love, {bouquet.from || 'me'}</p>
    </div>
  )
}
