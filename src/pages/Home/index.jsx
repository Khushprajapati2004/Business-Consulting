import React from 'react'
import HeroSection from '../../HomeSection/Hero'
import States from '../../HomeSection/States'
import Service from '../../HomeSection/Service'
import BusiCounsel from '../../HomeSection/BusiCounsel'
import Sectors from '../../HomeSection/Sectors'
import Content from '../../HomeSection/Content'
import Footer from '../../components/Footer'
import PartnerLogo from '../../HomeSection/PartnerLogo'
import News from '../../HomeSection/News'
import Testimonials from '../../HomeSection/Testimonials'
import Header from '../../components/Header'

const Home = () => {
  return (
    <>
      <Header />
      <HeroSection />
      <States />
      <Service />
      <BusiCounsel />
      <Sectors />
      <Content />
      <Testimonials />
      <News />
      <PartnerLogo />
      <Footer />
    </>
  )
}

export default Home     