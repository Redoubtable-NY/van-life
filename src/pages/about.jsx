import { Link } from 'react-router-dom'
import vanCamper from '../../public/van-life-assets/about-van-camper.png'

export default function About(){
  return(
    <>
      <section className='about-content-container'>
        <img className="camper-star-van" src={`${vanCamper}`} alt="man sitting on camper van looking at the stars in front of his roof tent"/>
        <div className='about-headline-and-copy-container'>
          <h1 className='about-headline'>Don’t squeeze in a sedan when you could relax in a van.</h1>
          <p className='about-body-copy-paragraph-one'>Our mission is to enliven your road trip with the perfect travel van rental. Our vans are recertified before each trip to ensure your travel plans can go off without a hitch.
          (Hitch costs extra 😉)</p>
          <p className='about-body-copy-paragraph-two'>Our team is full of vanlife enthusiasts who know firsthand the magic of touring the world on 4 wheels.</p>
        </div>
        <div className='about-subheadline-and-cta-container'>
            <h2>Your destination is waiting.<br />Your van is ready.</h2>
            <Link to="/vans" className='link-button'>Explore our vans</Link>
        </div>
      </section>
      <footer className='site-footer'>
      <div className='footer-contents'>
        <p>&copy; 2022 #VANLIFE</p>
        <p></p>
      </div>
    </footer>
  </>
  )
} 