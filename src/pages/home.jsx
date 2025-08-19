import { Link } from 'react-router-dom'

export default function Home(){
    return(
      <>
        <section className='hero-section'>
          <div className='hero-content-container'>
            <h1>You got the travel plans, we got the travel vans.</h1>
            <p>Add adventure to your life by joining the #vanlife movement. Rent the perfect van to make your perfect road trip.</p>
            <Link className='home-cta' to="vans">Find your van</Link>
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