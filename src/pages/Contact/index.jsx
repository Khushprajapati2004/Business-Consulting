import React from 'react'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import HeroContact from '../../ContactSection/HeroContact'
import ContactForm from '../../ContactSection/ContactForm'
import OurOffice from '../../ContactSection/OurOffice'
import ContactInfo from '../../ContactSection/ContactInfo/index'

const Contact = () => {
  return (
    <>
        <Header />
        <HeroContact />
        <ContactInfo />
        <ContactForm />
        <OurOffice />
        <Footer />
    </>
  )
}

export default Contact