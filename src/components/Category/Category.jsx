import { ArrowLeft, ArrowRight } from 'lucide-react'
import './Category.scss'

function Category(){
    const CATEGORY_BTNS = [
        {item: "Drama", isActive: true},
        {item: "Action", isActive: true},
        {item: "Adventure", isActive: false},
        {item: "Romance", isActive: false},
        {item: "Fantasy", isActive: true},
        {item: "Comedy", isActive: false},
        {item: "Animation", isActive: false},
        {item: "Thriller", isActive: true},
        {item: "Mystery", isActive: false},

    ]
    return (
        <section id="category">
            <div className="container">
                <div className="category">
                    <div className="category-top">
                        <h3>Movies</h3>
                        <a href="#">See More <ArrowRight/>
                        </a>
                    </div>
                    <div className="category-center">
                        <ArrowLeft/>
                        {CATEGORY_BTNS.map((btn, idx) => (
                            <button key={idx} style = {{
                                backgroundColor: btn.isActive ? "#ec5baa":
                                "transparent"
                            }}>{btn.item}</button>
                        ))}
                        <ArrowRight/>
                    </div>
                    <div className="category-bottom">
                        <img src="public/movie1.png" alt="" />
                        <img src="public/movie2.png" alt="" />
                        <img src="public/movie3.png" alt="" />
                        <img src="public/movie4.png" alt="" />
                        <img src="public/movie5.png" alt="" />

                    </div>
                </div>
            </div>
        </section>
    )
}

export default Category