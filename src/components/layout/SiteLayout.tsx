import type { PropsWithChildren } from 'react'
import { Header } from '../navigation/Header'
import { Footer } from '../navigation/Footer'

export function SiteLayout({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen bg-white text-ink">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  )
}
