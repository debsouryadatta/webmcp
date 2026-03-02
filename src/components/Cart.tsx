import { Trash2, ShoppingCart, X } from 'lucide-react'
import { useStore } from '../lib/store'

export default function Cart() {
  const items = useStore((s) => s.items)
  const removeFromCart = useStore((s) => s.removeFromCart)
  const clearCart = useStore((s) => s.clearCart)
  const total = useStore((s) => s.getTotal())
  const count = useStore((s) => s.getItemCount())

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 sticky top-6 shadow-sm">
      <div className="flex items-center gap-2 mb-6 pb-4 border-b border-gray-100">
        <ShoppingCart size={20} className="text-black" />
        <h2 className="text-lg font-semibold text-black">
          Your Order {count > 0 && `(${count})`}
        </h2>
      </div>

      {items.length === 0 ? (
        <p className="text-sm text-gray-400 text-center py-8">Your cart is empty</p>
      ) : (
        <>
          <ul className="space-y-4 mb-6">
            {items.map((item) => (
              <li
                key={item.menuItem.id}
                className="flex items-start justify-between"
              >
                <div className="flex-1 min-w-0 pr-4">
                  <p className="text-sm font-medium text-black truncate">
                    {item.menuItem.name}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {item.quantity} x ${item.menuItem.price.toFixed(2)}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-black">
                     ${(item.quantity * item.menuItem.price).toFixed(2)}
                  </span>
                  <button
                    onClick={() => removeFromCart(item.menuItem.id)}
                    className="p-1 text-gray-400 hover:text-red-500 cursor-pointer transition-colors"
                    aria-label={`Remove ${item.menuItem.name}`}
                  >
                    <X size={16} strokeWidth={2} />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="border-t border-gray-100 pt-4 mb-6">
            <div className="flex justify-between font-semibold text-base text-black">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          <button
            onClick={clearCart}
            className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-lg text-sm font-medium transition-colors cursor-pointer"
          >
            <Trash2 size={16} strokeWidth={2} />
            Clear Cart
          </button>
        </>
      )}
    </div>
  )
}
