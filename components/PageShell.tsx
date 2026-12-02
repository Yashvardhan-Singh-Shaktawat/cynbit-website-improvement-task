import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div id="top" className="min-h-screen flex flex-col bg-surface">
      <Navbar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  )
}

