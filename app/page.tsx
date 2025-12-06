import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import Courses from './components/Courses'
import Certifications from './components/Certifications'
import Research from './components/Research'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <About />
      <Education />
      <Courses />
      <Certifications />
      <Research />
      <Projects />
      <Experience />
      <Contact />
    </div>
  )
}

