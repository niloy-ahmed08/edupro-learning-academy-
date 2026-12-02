import React from 'react'
import Hero from './Section/Hero'
import About from './Section/About'
import Courses from './Section/Courses'
import Teachers from './Section/Teachers'
import Results from './Section/Results'
import Contact from './Section/Contact'
import Testimonials from './Section/Testimonials'


const Home = () => {
  return (
    <div>
  
      <Hero/>
      <About/>
      <Courses/>
      <Teachers/>
      <Results/>
      <Testimonials/>
      <Contact/>
    </div>
  )
}

export default Home
