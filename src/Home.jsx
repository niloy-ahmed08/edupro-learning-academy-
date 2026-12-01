import React from 'react'
import NavBar from './Components/NavBar'
import Footer from './Components/Footer'
import Hero from './Section/Hero'
import About from './Section/About'
import Courses from './Section/Courses'


const Home = () => {
  return (
    <div>
      <NavBar/>
      <Hero/>
      <About/>
      <Courses/>
      <Footer/>
    </div>
  )
}

export default Home
