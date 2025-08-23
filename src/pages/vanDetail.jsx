import { useState, useEffect } from "react"
import { useParams } from "react-router-dom"

export default function VanDetail(){
    const [vanDeepDive, setVanDeepDive] = useState(null)
    const params = useParams()
    
    useEffect(() => {
        fetch(`/api/vans/${params.id}`) 
            .then(resp => resp.json())
            .then(data => setVanDeepDive(data.vans))

    }, [params.id])

    const titleCaseVanType = vanDeepDive ? `${vanDeepDive.type.substring(0,1).toUpperCase() + vanDeepDive.type.substring(1)}` : ""

    console.log(vanDeepDive)

    return(
        <>
        { vanDeepDive  ? 
            <section className="van-detail-view-container">
                <div className="van-deep-dive-rental-details">
                    <img className="van-detail-view-hero-shot" src={vanDeepDive.imageUrl} alt={`photo of the ${vanDeepDive.name} van`}/>
                    <p className={`van-deep-dive-type ${vanDeepDive.type}`}>{titleCaseVanType}</p>
                    <h1>{vanDeepDive.name}</h1>
                    <p className="van-deep-dive-price-and-interval">${vanDeepDive.price}<span>/day</span></p>
                </div>
                <div className="van-deep-dive-story-and-cta-container">
                    <p className="van-deep-dive-story">The Modest Explorer is a van designed to get you out of the house and into nature. This beauty is equipped with solar panels, a composting toilet, a water tank and kitchenette. The idea is that you can pack up your home and escape for a weekend or even longer!</p>
                    <button className="van-detail-view-cta">Rent this van</button>
                </div>
            </section>
            : 
            <section className="van-detail-view-container">
                <p>Loading...</p> 
            </section>
        } 
            <footer className='site-footer'>
            <div className='footer-contents'>
                <p>&copy; 2022 #VANLIFE</p>
                <p></p>
            </div>
            </footer>
        </>
    )
}