import Category from "../Category/Category"
import Header from "../Header/Header"
import Hero from "../Hero/Hero"
import Trend from "../Trend/Trend"

function Home() {
    return (
        <>
        <div className="wrapper">
      <div className="gradient"></div>
      <Header/>
      <Hero/>
          </div>
      <Trend/>
      <Category/> 
        </>
    )
}

export default Home