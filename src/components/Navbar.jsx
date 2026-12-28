import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Button from './Button'
export const links = [['/', 'Home'], ['/create', 'Create Bouquet'], ['/flowers', 'Flower Collection'], ['/creations', 'My Creations'], ['/about', 'About Us']]
export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <nav className="flex flex-wrap items-center justify-between gap-3 bg-white p-4">
      <Link to="/" className="font-script text-3xl text-rose">🌸 Bloom & Send</Link>
      <button className="lg:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <div className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-4 lg:flex lg:w-auto lg:flex-row lg:items-center`}>
        {links.map(([to, label]) => <NavLink key={to} to={to} onClick={() => setOpen(false)} className={({ isActive }) => isActive ? 'font-bold text-rose' : ''}>{label}</NavLink>)}
        <Button to="/create" onClick={() => setOpen(false)}>Create Your Bouquet</Button>
      </div>
    </nav>
  )
}
