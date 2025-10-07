import React from 'react'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import HeroService from '../../components/ServiceSection/HeroService'
import AllServices from '../../components/ServiceSection/AllServices'
import PartnerLogo from '../../HomeSection/PartnerLogo'
import ContentServivce from '../../components/ServiceSection/ContentService'
import BusinessConsulting from '../../components/ServiceSection/BusinessConsulting'
import LatestProjects from '../../components/ServiceSection/LatestProject'
import NewsLetter from '../../components/ServiceSection/NewsLatter'

const Services = () => {
  return (
    <>
        <Header />
        <HeroService />
        <PartnerLogo />
        <AllServices />
        <ContentServivce />
        <BusinessConsulting />
        <LatestProjects />
        <NewsLetter />
        <Footer />
    </>
  )
}

export default Services