import { Plus } from 'lucide-react'
import type { MenuItem as MenuItemType } from '../lib/menu'
import { useStore } from '../lib/store'

export default function MenuItem({ item }: { item: MenuItemType }) {
  const addToCart = useStore((s) => s.addToCart)

  return (
    <div className="bg-white border border-gray-200 p-5 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 flex flex-col">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-base font-semibold text-black">
          {item.name}
        </h3>
        <span className="text-base font-medium text-gray-900 ml-3 whitespace-nowrap">
          ${item.price.toFixed(2)}
        </span>
      </div>
      <p className="text-sm text-gray-500 mb-6 leading-relaxed flex-1">
        {item.description}
      </p>
      <button
        onClick={() => addToCart(item)}
        className="mt-auto flex items-center justify-center gap-2 w-full py-2.5 bg-black hover:bg-gray-800 text-white rounded-lg text-sm font-medium transition-colors duration-200 cursor-pointer"
      >
        <Plus size={16} strokeWidth={2} />
        Add to Order
      </button>
    </div>
  )
}
