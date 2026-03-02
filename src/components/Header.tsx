import { Link } from '@tanstack/react-router'
import { UtensilsCrossed, ShoppingCart } from 'lucide-react'
import { useStore } from '../lib/store'

export default function Header() {
  const count = useStore((s) => s.getItemCount())

  return (
    <header className="px-6 py-4 flex items-center justify-between bg-white text-black border-b border-gray-200">
      <Link to="/" className="flex items-center gap-3">
        <UtensilsCrossed size={24} className="text-black" />
        <h1 className="text-xl font-semibold tracking-wide">
          The Local Eatery
        </h1>
      </Link>

      <div className="relative">
        <ShoppingCart size={24} className="text-black" />
        {count > 0 && (
          <span className="absolute -top-2 -right-3 bg-black text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full border border-white">
            {count}
          </span>
        )}
      </div>
    </header>
  )
}
