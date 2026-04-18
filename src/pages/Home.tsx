import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ChatAssistant from '@/components/ChatAssistant'
import Hero from '@/sections/Hero'
import Portfolio from '@/sections/Portfolio'
import Pricing from '@/sections/Pricing'
import Contact from '@/sections/Contact'

export default function Home() {
  return (
    <div className="min-h-screen bg-[#111111]">
      <Header />
      <main>
        <Hero />
        <Portfolio />
        <Pricing />
        <Contact />
      </main>
      <Footer />
      <ChatAssistant />
    </div>
  )
}
