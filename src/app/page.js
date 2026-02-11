import Navbar from '@/components/layout/Navbar'
import Hero from '@/components/sections/Hero'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        
        <section id="about" className="min-h-screen flex items-center justify-center bg-dark-800">
          <h2 className="text-4xl font-cyberpunk text-primary">About Section (Coming Soon)</h2>
        </section>
        
        <section id="projects" className="min-h-screen flex items-center justify-center bg-dark-900">
          <h2 className="text-4xl font-cyberpunk text-secondary">Projects Section (Coming Soon)</h2>
        </section>
        
        <section id="contact" className="min-h-screen flex items-center justify-center bg-dark-800">
          <h2 className="text-4xl font-cyberpunk text-accent">Contact Section (Coming Soon)</h2>
        </section>
      </main>
    </>
  )
}