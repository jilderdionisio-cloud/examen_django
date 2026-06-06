import { NavLink } from 'react-router-dom'
import { Database } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

function Navbar() {
  const getLinkClass = ({ isActive }) =>
    isActive
      ? 'bg-primary text-primary-foreground shadow hover:bg-primary/90'
      : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'

  return (
    <header className="sticky top-0 z-20 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <NavLink className="flex items-center gap-2 font-semibold" to="/">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Database className="h-5 w-5" aria-hidden="true" />
          </span>
          JSONFeed React
        </NavLink>

        <nav className="flex items-center gap-2" aria-label="Principal">
          <Button asChild variant="ghost" className="flex-1 sm:flex-none">
            <NavLink className={getLinkClass} to="/">
              Inicio
            </NavLink>
          </Button>
          <Button asChild variant="ghost" className="flex-1 sm:flex-none">
            <NavLink className={getLinkClass} to="/entities">
              Entidades
            </NavLink>
          </Button>
        </nav>
      </div>
      <Separator />
    </header>
  )
}

export default Navbar
