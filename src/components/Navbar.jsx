import { useState } from 'react'

function Navbar(){
    const [menuOpen, setMenuOpen] = useState(false)

    return(
        <>
         <header className="navigation">

        <a href="#" className="logo"><span>Rokia</span></a>

        <ul className={menuOpen ? "nav-links active" : "nav-links"}>
            <li>
                <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            </li>
            <li>
                <a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>
            </li>
            <li>
                <a href="#projects" onClick={() => setMenuOpen(false)}>Hobbies</a>
            </li>
            <li>
                <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
            </li>
        </ul>

        <i
            className="fa-solid fa-bars"
            id="menu-icon"
            onClick={() => setMenuOpen(!menuOpen)}
        ></i>

        <a href="https://github.com/devrocky1">
        <button className="visit-btn">Visit GitHub</button>
        </a>

    </header>
        </>
    )
}
export default Navbar