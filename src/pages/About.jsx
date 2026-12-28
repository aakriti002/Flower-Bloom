import Button from '../components/Button'
const parts = [['Our Story', 'Bloom & Send began with a simple idea: flowers can say what is hard to put into words.'], ['Our Purpose', 'We are a virtual bouquet platform that helps people express emotions through personalised digital flowers.'], ['Why Bloom & Send?', 'No account, no waiting, no wilting. Your creations stay in your own browser.']]
export default function About() {
  return (<>
    <h1>A Little Happiness in Every Bouquet.</h1>
    <div className="rounded-3xl bg-lilac p-10 text-center text-6xl">🌷🌸🌻🌹🌼</div>
    {parts.map(([t, p]) => <section key={t} className="card mt-4"><h3>{t}</h3><p>{p}</p></section>)}
    <div className="mt-6 text-center"><Button to="/create">Create Your Bouquet</Button></div>
  </>)
}
