import type { MenuItem as MenuItemType } from '../lib/menu'
import MenuItem from './MenuItem'

export default function MenuSection({
  title,
  items,
}: {
  title: string
  items: MenuItemType[]
}) {
  return (
    <section className="mb-12">
      <h2 className="text-2xl font-semibold text-black mb-6 border-b border-gray-200 pb-3">
        {title}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
        {items.map((item) => (
          <MenuItem key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}
