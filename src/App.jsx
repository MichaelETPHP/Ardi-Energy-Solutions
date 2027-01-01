import { useEffect } from 'react'
import Navbar from './components/Navbar'
import ActionBar from './components/ActionBar'
import Snow from './components/Snow'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Services from './sections/Services'
import Specialized from './sections/Specialized'
import Products from './sections/Products'
import Projects from './sections/Projects'
import Certifications from './sections/Certifications'
import Clients from './sections/Clients'
import Team from './sections/Team'
import Contact from './sections/Contact'
import EvCornerPage from './pages/EvCornerPage'
import { holidayMode } from './content'
import { isEvPage } from './seo'

const App = ({ path }) => {
  // In dev the section does not exist yet when the browser looks for the hash.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <>
      <a href='#main' className='skip-link'>
        Skip to content
      </a>
      <Navbar path={path} />
      <main id='main'>
        {isEvPage(path) ? (
          <EvCornerPage />
        ) : (
          <>
            <Hero />
            <About />
            <Services />
            <Specialized />
            <Products />
            <Projects />
            <Certifications />
            <Clients />
            <Team />
          </>
        )}
        <Contact ev={isEvPage(path)} />
      </main>
      <Footer />
      <ActionBar />
      {holidayMode && <Snow />}
    </>
  )
}

export default App
