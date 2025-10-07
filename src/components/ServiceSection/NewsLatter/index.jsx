import React from 'react'
import './NewsLatter.scss'

const NewsLetter = () => {
    return (
        <>
            <section className='bg-part'>
                <div className='newsletter container'>
                    <h2 className='headline'>
                        Are you looking for innovative solutions?
                    </h2>

                    <p className='tagline-para'>
                        Sed lorem ut nulla tortor sit eget felis. Integer malesuada curabitur <br /> vel interdum leo justo at ultricies. Tincidunt
                    </p>

                    <div className="btn-div">
                        <button className="cta-btn primary">Learn more</button>
                    </div>
                </div>
            </section>
        </>
    )
}

export default NewsLetter