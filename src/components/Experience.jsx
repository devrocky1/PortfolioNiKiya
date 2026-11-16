import image2 from '../assets/image2.jpg'
function Experience(){
   return(
        <>
        <section id="experience" className="experience">

        <h2 className="section-title">Favorites</h2>

        <div className="experience-info">

            <div className="grid">

                <div className="grid-card">
                    <i className="fa-solid fa-star"></i>
                    <span>Foods</span>
                    <h3>My Comfort Foods</h3>
                    <p>Takoyaki</p>
                </div>

                <div className="grid-card">
                    <i className="fa-solid fa-house"></i>
                    <span>Place</span>
                    <h3>Somewhere Comfortable</h3>
                    <p>Nature</p>
                </div>

                <div className="grid-card">
                    <i className="fa-solid fa-fill"></i>
                    <span>Color</span>
                    <h3>Something Girly</h3>
                    <p>Pink</p>
                </div>

                <div className="grid-card">
                    <i className="fa-solid fa-music"></i>
                    <span>Songs</span>
                    <h3>Music to my Ears</h3>
                    <p>Old Songs</p>
                </div>
            </div>

            <img src={image2} alt=""/>

        </div>
    </section>
        </>
    )
}
export default Experience