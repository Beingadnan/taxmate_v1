import React from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import ReferralProcess from './components/ReferralProcess'
import ReferralBenefits from './components/ReferralBenefits'
import FAQ from './components/FAQ'


export default function App() {
  return (
    <div>
      <Navbar/>
      <HeroSection/>
      <ReferralProcess/>
      <ReferralBenefits/>
      <FAQ/>
    </div>
  )
}
