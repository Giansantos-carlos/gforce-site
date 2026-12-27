import About from './components/About'
import Contact from './components/Contact'
import Conteudos from './components/Conteudos'
import FinalCta from './components/FinalCta'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Process from './components/Process'
import Projects from './components/Projects'
import Roadmap from './components/Roadmap'
import Services from './components/Services'
import Skills from './components/Skills'
import './App.css'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Skills />
        <Process />
        <Roadmap />
        <Conteudos />
        <FinalCta />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
