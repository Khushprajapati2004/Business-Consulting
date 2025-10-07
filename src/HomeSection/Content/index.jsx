import React from 'react'
import './content.scss'
import Photo from '../../assets/photo.png'

const Content = () => {
    return (
        <div className='parent'>
            <section className='container main-sect font-albert'>
                {/* Left  */}
                <div className='left-part'>
                    <span>Business consulting</span>

                    <h2>Progressive solutions for progressive businesses.</h2>

                    <p>Sed lorem ut nulla tortor sit eget felis. Integer malesuada curabitur vel interdum leo justo at ultricies. 
                        Sit aliquet tempus elementum ac nibh lorem nulla morbi nullam. Tincidunt massa amet sagittis aliquam turpis volutpat.
                         Vitae aliquam malesuada varius felis... </p>

                    <button>
                        Learn more
                    </button>
                </div>

                {/* Right  */}
                <div className='right-part'>
                    <img src={Photo} alt="right-side-photo" />
                </div>



            </section>
        </div>
    )
}

export default Content;

