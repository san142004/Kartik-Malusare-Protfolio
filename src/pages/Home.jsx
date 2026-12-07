import Navbar from '../components/layout/Navbar.jsx'
import Hero from '../components/sections/Hero.jsx'
import About from '../components/sections/About.jsx'
import Expertise from '../components/sections/Expertise.jsx'
import Tools from '../components/sections/Tools.jsx'
import Experience from '../components/sections/Experience.jsx'
import Projects from '../components/sections/Projects.jsx'
import Certifications from '../components/sections/Certifications.jsx'
import Education from '../components/sections/Education.jsx'
import Contact from '../components/sections/Contact.jsx'
import Footer from '../components/layout/Footer.jsx'
import SEO from '../components/seo/SEO.jsx'

function Home() {
  return (
    <>
      <SEO
        title="Marketing Portfolio"
        description="Demo personal portfolio for a Digital Marketing and Performance Marketing professional."
      />
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Expertise />
        <Tools />
        <Experience />
        <Projects />
        <Certifications />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default Home
