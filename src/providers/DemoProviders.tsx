import type { ReactNode } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { BasketFabProvider } from '../context/BasketFabContext'

/** Wrap previews/examples that use BasketFab, ShortcutItem links, or BasketFab navigation. */
export function DemoProviders({ children }: { children: ReactNode }) {
  return (
    <BrowserRouter>
      <BasketFabProvider>{children}</BasketFabProvider>
    </BrowserRouter>
  )
}
