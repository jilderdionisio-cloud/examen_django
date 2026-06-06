import { NavLink } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'

import { Separator } from '@/components/ui/separator'

function Navbar() {
  const getLinkClass = ({ isActive }) =>
    [
      'inline-flex h-9 items-center rounded-md px-3 text-sm font-medium transition-colors',
      isActive
        ? 'bg-secondary text-foreground'
        : 'text-muted-foreground hover:bg-secondary/70 hover:text-foreground',
    ].join(' ')

  return (
    <header className="sticky top-0 z-20 border-b bg-white/90 shadow-[0_1px_12px_rgba(15,23,42,0.04)] backdrop-blur-md">
      <div className="mx-auto flex min-h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <NavLink className="flex min-w-0 items-center gap-2.5" to="/">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border bg-background text-primary">
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-sm font-semibold tracking-tight text-foreground sm:text-base">
              FakeStore
            </span>
            <span className="block truncate text-xs font-medium text-muted-foreground">
              Catálogo online
            </span>
          </span>
        </NavLink>

        <nav
          className="flex shrink-0 items-center gap-1 rounded-md border bg-background/80 p-1"
          aria-label="Principal"
        >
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
