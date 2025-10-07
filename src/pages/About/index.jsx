import React from 'react'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import PartnerLogo from '../../HomeSection/PartnerLogo'
import News from '../../HomeSection/News'
import HeroAbout from '../../AboutSection/HeroAbout'
import HelpAbout from '../../AboutSection/HelpAbout'
import OurTeam from '../../AboutSection/OurTeam'
import AboutContent from '../../AboutSection/AboutContent'
import BusinessGrowth from '../../AboutSection/BusinessGrowth'
import FAQSection from '../../AboutSection/FAQSection'

const About = () => {
  return (
    <>
        <Header />
        <HeroAbout />
        <HelpAbout />
        <OurTeam />
        <BusinessGrowth />
        <AboutContent />
        <FAQSection />
        <News />
        <PartnerLogo />
        <Footer />
    </>
  )
}

export default About