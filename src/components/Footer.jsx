import { Link } from 'react-router-dom'
import { Instagram, Facebook, Twitter } from 'lucide-react'
import { links } from './Navbar'
export default function Footer() {
  return (
    <footer className="mt-12 space-y-3 bg-blush p-8 text-center">
      <p className="font-script text-3xl">🌸 Bloom & Send</p>
      <p>A Little Bloom, A Lot of Love. Virtual bouquets made by you.</p>
      <div className="flex flex-wrap justify-center gap-4">{links.map(([to, l]) => <Link key={to} to={to}>{l}</Link>)}</div>
      <div className="flex justify-center gap-4" aria-hidden="true"><Instagram /><Facebook /><Twitter /></div>
      <p className="text-sm">© {new Date().getFullYear()} Bloom & Send</p>
    </footer>
  )
}
