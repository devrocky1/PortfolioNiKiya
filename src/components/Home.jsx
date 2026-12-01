import image from '../assets/image.png'
function Home(){
    return(
 <>
 
    <section id="about" className="about">
        <div className="about-container">
            <img src={image} alt=""/>
            <div className="info-box">

                <div className="text">
                    <h3>Hello, I'm </h3>
                    <h1>Rokia Gemarino</h1>
                    <span>2nd Year IT Student</span>
                </div>

                <div className="btn-group">
                    <a href="/certificates.pdf" target="_blank" rel="noreferrer">
                    <div className="btn">view</div>
                    </a>
                    <a href="mailto:rokia.gemarino@cvsu.edu.ph">
                    <div className="btn">contact</div>
                    </a>
                </div>

                <div className="socials">

                    <a href="https://discord.com/users/1335543225192022065">
                    <i className="fa-brands fa-discord"></i>
                    </a>

                    <a href="https://www.instagram.com/rawkia_?vrfl=Yzc1M29nemh0d3Y=">
                    <i className="fa-brands fa-instagram"></i>
                    </a>

                    <a href="https://www.facebook.com/share/19yXuxcT7v/">
                    <i className="fa-brands fa-facebook"></i>
                    </a>

                </div>

            </div>
        </div>
    </section>
 </>
    )
}
export default Home