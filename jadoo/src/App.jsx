import React from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Services from './pages/Services'
import Destinations from './pages/Destinations'
import Trip from './pages/Trip'
import Subscrite from './pages/Subscrite'
import Sponser from './pages/Sponser'
import Footer from './components/Footer'

const App = () => {
  return (
    <div className='md:px-30'>
      <Navbar/>
      <Home/>
      <Services/>
      <Destinations/>
      <Trip/>
      <Sponser/>
      <Subscrite/>
      <Footer/>
    </div>
  )
}

export default App
