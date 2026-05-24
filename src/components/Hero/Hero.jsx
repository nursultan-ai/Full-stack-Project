import { ArrowRight, Play } from 'lucide-react'
import './Hero.scss'

function Hero() {
    return (
        <section id="hero">
            <div className="container">
                <div className="hero">
                    <div className="hero-content">
                        <h1>Mission Imposible</h1>
                        <h2>Dead Reckoning <span>(Part One)</span></h2>
                        <p>With the price on his head ever increasing, legendary hit man John Wick takes <br/>
                         his fight against the High Table global as he seeks out the most powerful <br/>
                          players in the underworld, from New York to Paris to Japan to Berlin.</p>
                          <div className="hero-movie-data">
                            <img src="/rates.svg" alt="rates" />
                            <img src="/iimdb.svg" alt="ii" />
                            <img src="/image 41.png" alt="im" />
                          </div>
                          <div className="hero-btns">
                            <button className='left'>
                                <Play/> Whatch Movie
                            </button>
                            <button className='right'>
                                MOre Info <ArrowRight/>
                            </button>
                          </div>
                    </div>
                    <div className="hero-trailers">
                        <img src="/tr.svg" alt="trailer" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero