import { Bell, Moon, Search, User } from 'lucide-react'
import './Header.scss'
import { Link } from 'react-router-dom'

function Header(){  
    const navigations = [
        {href:"/", title: "Home"},
        {href:"/", title: "Pricing"},
        {href:"/", title: "Movies"},
        {href:"/", title: "Series"},
        {href:"/", title: "Collection"},
        {href:"/Admin", title: "Admin"},

    ]
    return (
        <header id="header">
            <div className="container">
                <div className="header">
                    <div className="header-nav">
                        <img src="/Header.svg" alt="headerLogo" />
                        <nav>
                            {navigations.map((n)=> (
                                <li key={n.title}>
                                    <Link to={n.href}>{n.title}</Link>
                                </li>
                            ))}
                        </nav>
                        <div className="header-icons">
                            <Search />
                            <Bell />
                            <User />
                            <Moon />
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header