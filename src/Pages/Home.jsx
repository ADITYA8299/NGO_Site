import React from 'react'
import Landing from '../Components/Landing/Landing'
import LandingNext from '../Components/LandingNext/LandingNext'
import OurImpact from '../Components/OurImpact/OurImpact'
import OurProgramme from '../Components/OurProgramme/OurProgramme'
import Substainable from '../Components/Substainable/Substainable'
import SupportCause from '../Components/SupportCause/SupportCause'

const Home = () => {
  return (
    <div>
        <Landing/>
        <LandingNext/>
        <OurImpact/>
        <OurProgramme/>
        <Substainable/>
        <SupportCause/>
    </div>
  )
}

export default Home