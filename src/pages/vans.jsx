import { useEffect, useState } from "react";


export default function Vans(){
    const [vans, setVans] = useState([])

    useEffect(()=>{
        fetch("/api/vans")
            .then(resp => resp.json())
            .then(data => setVans(data.vans))
    }, [])

    const vanOptions = vans.map((van) => {
        return(
            <div key={van.id} className="van-container">
                <img src={van.imageUrl} className="van-hero-shot"/>
                <div className="model-plus-tag-container">
                    <p className="model-name">{van.name}</p>
                    <div className="model-tag">{van.type}</div>
                </div>
                <div className="model-rental-price-container">
                    <p className="cost">{van.price}</p>
                    <p className="cost-interval">/day</p>
                </div>
            </div>

        )
    })

    return(
        <>
            <section className="van-choices">
                <header className="van-header">
                    <h1>Vans page goes here 🚐</h1>
                </header>
                <section className="van-choices-container">
                    {vanOptions}
                </section>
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