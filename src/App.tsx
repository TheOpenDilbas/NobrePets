import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { ScrollProgress } from './components/layout/ScrollProgress'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { Pillars } from './components/sections/Pillars'
import { Adoption } from './components/sections/Adoption'
import { Help } from './components/sections/Help'
import { Philosophy } from './components/sections/Philosophy'
import { Contact } from './components/sections/Contact'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>

      <ScrollProgress />
      <Header />

      <main id="conteudo">
        <Hero />
        <About />
        <Pillars />
        <Adoption />
        <Help />
        <Philosophy />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
