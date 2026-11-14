function Navbar(){
    return(
        <>
         <header className="navigation">
        
        <a href="#" className="logo"><span>Rokia</span></a>
        <ul className="nav-links">
            <li>
                <a href="#about">About</a>
            </li>

            <li>
                <a href="#experience">Favorites</a>
            </li>

            <li>
                <a href="#projects">Hobbies</a>
            </li>

            <li>
                <a href="#contact">Contact</a>
            </li>
        </ul>

        <i className="fa-solid fa-bars" id="menu-icon"></i>

        <a href="https://github.com/devrocky1">
        <button className="visit-btn">Visit GitHub</button>
        </a>

    </header>
        </>
    )
}
export default Navbar