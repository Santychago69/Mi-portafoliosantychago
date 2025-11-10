import React from 'react'
import Navbar from './assets/compoments/Navbar'
import Hero from './assets/compoments/Hero'
import ParticlesBackground from './assets/compoments/Particle'
import Acerca from './assets/compoments/Acerca'
import Contacto from './assets/compoments/Contacto'
import Footer from './assets/compoments/Footer'

export const App = () => {
  return (
    <>
      <ParticlesBackground/>
      <Navbar />
      <Hero />
      <Acerca/>
      <Contacto/>
      <Footer/>
    </>
  )
}
export default App