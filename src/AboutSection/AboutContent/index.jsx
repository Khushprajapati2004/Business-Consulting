import React from 'react'
import BlurImg from '../../assets/blur.png'

const AboutContent = () => {
    return (
        <div className='parent'>
            <section className='container main-sect font-albert'>
                {/* Left  */}
                <div className='left-part'>
                    <span>Business consulting</span>

                    <h2>We empower people to take control of their finances</h2>

                    <p>Sed lorem ut nulla tortor sit eget felis. Integer malesuada curabitur vel interdum leo justo at ultricies. Sit aliquet tempus elementum ac nibh lorem nulla morbi nullam.
                         Tincidunt massa amet sagittis aliquam turpis volutpat. Vitae aliquam malesuada varius felis...  </p>

                    <button>
                        Learn more
                    </button>
                </div>

                {/* Right  */}
                <div className='right-part'>
                    <img src={BlurImg} alt="right-side-photo" />
                </div>



            </section>
        </div>
    )
}

export default AboutContent;

