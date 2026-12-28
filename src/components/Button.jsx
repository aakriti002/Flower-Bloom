import { Link } from 'react-router-dom'
export default function Button({ to, soft, className = '', ...props }) {
  const style = `inline-block rounded-full px-5 py-3 font-bold transition hover:-translate-y-0.5 disabled:opacity-40 ${soft ? 'bg-butter' : 'bg-rose text-white'} ${className}`
  return to ? <Link to={to} className={style} {...props} /> : <button type="button" className={style} {...props} />
}
