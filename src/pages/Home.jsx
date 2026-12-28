import Button from '../components/Button'
import FlowerCard from '../components/FlowerCard'
import OccasionCard from '../components/OccasionCard'
import BouquetPreview from '../components/BouquetPreview'
import { flowers } from '../data/flowers'
const sample = { wrap: 'Pastel pink', ribbon: 'Gold', style: 'Classic Round', items: { Rose: { qty: 4, colour: 'red' }, Daisy: { qty: 3, colour: 'white' }, Tulip: { qty: 3, colour: 'purple' } } }
const steps = [['Choose Your Flowers', 'Pick your favourite flowers.'], ['Make It Personal', 'Choose wrapping, ribbon and a heartfelt message.'], ['Share the Love', 'Download or share your finished bouquet.']]
const occasions = [['Birthday', '🎂', 'bg-blush'], ['Anniversary', '💞', 'bg-lilac'], ['Friendship', '🤝', 'bg-butter'], ['Congratulations', '🎉', 'bg-sage'], ['Thank You', '🙏', 'bg-blush'], ['Just Because', '🌼', 'bg-lilac']]
export default function Home() {
  return (<>
    <section className="grid items-center gap-6 md:grid-cols-2">
      <div>
        <h1>Every Flower Tells a Story.</h1>
        <p className="mb-6">Create a bouquet as unique as the person you're sending it to.</p>
        <div className="flex flex-wrap gap-3"><Button to="/create">Create Your Bouquet</Button><Button to="/flowers" soft>Explore Flowers</Button></div>
      </div>
      <BouquetPreview bouquet={sample} />
    </section>
    <h2>Featured flowers</h2>
    <div className="grid-cards">{flowers.slice(0, 4).map((f) => <FlowerCard key={f.id} flower={f} />)}</div>
    <h2>How it works</h2>
    <div className="grid gap-4 md:grid-cols-3">{steps.map(([t, d], i) => <div key={t} className="card"><h3>{i + 1}. {t}</h3><p>{d}</p></div>)}</div>
    <h2>For every occasion</h2>
    <div className="grid gap-4 sm:grid-cols-3">{occasions.map(([n, e, c]) => <OccasionCard key={n} name={n} emoji={e} colour={c} />)}</div>
    <section className="card mt-10 text-center"><h2>Ready to Create Something Beautiful?</h2><Button to="/create">Start Creating</Button></section>
  </>)
}
