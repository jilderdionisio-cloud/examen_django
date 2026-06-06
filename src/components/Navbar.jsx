import { NavLink } from 'react-router-dom'
import { ShoppingBag, Store } from 'lucide-react'

import { Separator } from '@/components/ui/separator'

function Navbar() {
  const getLinkClass = ({ isActive }) =>
    [
      'relative inline-flex h-10 items-center justify-center rounded-md px-4 text-sm font-semibold transition-all',
      isActive
        ? 'bg-primary text-primary-foreground shadow-sm'
        : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
    ].join(' ')

  return (
    <header className="sticky top-0 z-20 border-b bg-background/85 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <NavLink className="flex items-center gap-3 font-semibold" to="/">
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-sm">
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block">FakeStore Catalog</span>
            <span className="flex items-center gap-1 text-xs font-medium text-muted-foreground">
              <Store className="h-3 w-3" aria-hidden="true" />
              Online marketplace
            </span>
          </span>
        </NavLink>

        <nav className="flex items-center gap-2" aria-label="Principal">
          <NavLink className={getLinkClass} to="/">
            Catálogo
          </NavLink>
          <NavLink className={getLinkClass} to="/entities">
            Entidades
          </NavLink>
        </nav>
      </div>
      <Separator />
    </header>
  )
}

export default Navbar
