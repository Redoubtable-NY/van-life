import { useEffect, useState } from "react";
import { Link } from "react-router-dom"
import { clsx } from "clsx"

export default function Vans(){
    const [vans, setVans] = useState([])

    useEffect(()=>{
        fetch("/api/vans")
            .then(resp => resp.json())
            .then(data => setVans(data.vans))
    }, [])

    const vanOptions = vans.map((van) => {
        
        const titleCaseVanType = `${van.type.substring(0,1).toUpperCase() + van.type.substring(1)}`

        const isSimple = van.type === "simple"
        const isRugged = van.type === "rugged"
        const isLuxury = van.type === "luxury"

        const classNames = clsx("model-tag",{
            "simple": isSimple,
            "rugged": isRugged,
            "luxury": isLuxury
        })

        return(
            <Link 
                to={`/vans/${van.id}`} 
                key={van.id}
                aria-label={`View details for ${van.name}, priced at $${van.price} per day.`}
            >
                <div className="van-container">
                    <img src={van.imageUrl} className="van-hero-shot" alt={`Image of ${van.name}`}/>
                    <div className="model-plus-tag-container">
                        <p className="model-name">{van.name}</p>
                        <div className={classNames}>{titleCaseVanType}</div>
                    </div>
                    <div className="model-rental-price-container">
                        <p className="cost">${van.price}</p>
                        <p className="cost-interval">/day</p>
                    </div>
                </div>
            </Link>

        )
    })

    return(
        <>
            <section className="van-choices">
                <header className="van-header">
                    <h1>Explore our van options</h1>
                </header>
                { vans.length < 1 ? <p className="loader">Loading...</p> : <section className="van-choices-container">
                    {vanOptions}
                </section>}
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