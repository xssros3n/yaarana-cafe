import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { foodMenuLists } from "../../constants"
import { beverageLists } from "../../constants"


const Cocktails = () => {

    useGSAP(() => {
        const parallaxTimeline = gsap.timeline({
            scrollTrigger: {
                trigger: '#cocktails',
                start: 'top 30%',
                end: 'bottom 80%',
                scrub: true,
            }
        })

        parallaxTimeline
        .from('#c-left-leaf', {
            x: -100, y: 100
        })
        .from('#c-right-leaf', {
            x: 100, y: 100
        })
    })   

  return (
    <section id='cocktails' className='noisy'>
        <img src="/images/cocktail-left-leaf.png" alt="l-leaf" id='c-left-leaf' />
        <img src="/images/cocktail-right-leaf.png" alt="r-leaf" id='c-right-leaf' />


        <div className="list">

            <div className="popular">
                <h2>Popular Dishes:</h2>


                <ul>{foodMenuLists.map(({name, category, detail, price}) => (
                    <li key={name}>
                        <div className="md:me-28">
                            <h3>{name}</h3>
                            <p>{category} | {detail}</p>
                        </div>
                        <span>- {price}</span>
                    </li>
                ))}</ul>
            </div>


            <div className="loved">
                <h2>Beverages:</h2>
                <ul>{beverageLists.map(({name, category, detail, price}) => (
                    <li key={name}>
                        <div className="md:me-28">
                            <h3>{name}</h3>
                            <p>{category} | {detail}</p>
                        </div>
                        <span>- {price}</span>
                    </li>
                ))}</ul>
            </div>

        </div>
    </section>
  )
}

export default Cocktails