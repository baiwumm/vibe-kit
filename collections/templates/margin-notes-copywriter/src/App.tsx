import { ClientLine } from './components/ClientLine'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Quotes } from './components/Quotes'
import { Samples } from './components/Samples'
import { Services } from './components/Services'
import { VoiceLab } from './components/VoiceLab'
import { content } from './content'

export default function App() {
  return (
    <div id="top" className="min-h-screen bg-paper text-ink">
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-70 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-[14px] focus:font-semibold focus:text-paper"
      >
        {content.skipLink}
      </a>

      <Header />

      <main>
        <Hero />
        <ClientLine />
        <Samples />
        <VoiceLab />
        <Services />
        <Quotes />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}