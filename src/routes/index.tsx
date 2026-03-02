import { createFileRoute } from '@tanstack/react-router'
import { useStore } from '../lib/store'
import { categories, categoryLabels } from '../lib/menu'
import MenuSection from '../components/MenuSection'
import Cart from '../components/Cart'
import WebMCPStatus from '../components/WebMCPStatus'

export const Route = createFileRoute('/')({ component: App })

function App() {
  const menu = useStore((s) => s.menu)

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      <section className="bg-white text-black py-16 px-6 text-center border-b border-gray-200">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
          The Local Eatery
        </h1>
        <p className="text-sm text-gray-500 uppercase tracking-widest font-medium">
          ~ Authentic food since 1968 ~
        </p>
        <div className="mt-6 flex justify-center gap-3">
          {['•', '•', '•'].map((s, i) => (
            <span key={i} className="text-gray-300 text-sm">{s}</span>
          ))}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col lg:flex-row gap-12">
        <main className="flex-1 min-w-0">
          {categories.map((cat) => (
            <MenuSection
              key={cat}
              title={categoryLabels[cat]}
              items={menu.filter((i) => i.category === cat)}
            />
          ))}
        </main>

        <aside className="w-full lg:w-80 shrink-0">
          <Cart />
        </aside>
      </div>

      <WebMCPStatus />
    </div>
  )
}
