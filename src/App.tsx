import Contact from './components/Contact'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Roadmap from './components/Roadmap'
import Skills from './components/Skills'
import './App.css'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Roadmap />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
