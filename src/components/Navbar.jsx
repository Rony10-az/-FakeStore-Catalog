import { NavLink } from 'react-router-dom'
import { cn } from '@/lib/utils'

const links = [
  { to: '/', label: 'Home' },
  { to: '/entities', label: 'Entities' },
]

export function Navbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3.5">
        <NavLink to="/" className="flex items-center gap-2 text-base font-semibold tracking-tight">
          <span className="text-xl">🛍️</span>
          FakeStore Catalog
        </NavLink>
        <div className="flex gap-1 rounded-lg border border-border bg-secondary/40 p-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                cn(
                  'rounded-md px-3 py-1.5 text-sm font-medium transition-colors hover:text-foreground',
                  isActive
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground'
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  )
}
