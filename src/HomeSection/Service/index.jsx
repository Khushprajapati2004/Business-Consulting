import React from 'react'
import './service.scss'
import ServiceGrid from '../../components/ServiceGrid'

const Service = () => {
    return (
        <div className='main font-albert'>
            <section className='service container'>
                <p className='tagline'>Business consulting</p>

                <div className='heading'>
                    <h2>What services do we offer for your business</h2>
                    <div className='right-section'>
                        <p>Sit aliquet tempus elementum ac nibh lorem nulla morbi nullam.
                            Tincidunt massa amet sagittis aliquam turpis volutpat. Vitae aliquam malesuada varius felis.
                        </p>
                        
                        <button>
                            <a href="/">
                            All services
                            </a>
                        </button>
                        
                    </div>
                </div>
            </section>

            <ServiceGrid />
        </div>
    )
}

export default Service