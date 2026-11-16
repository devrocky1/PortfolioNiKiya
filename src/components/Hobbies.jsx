import watty from '../assets/watty.jpg'
import roblox from '../assets/roblox.jpg'
import tiktok from '../assets/tiktok.jpg'
function Hobbies(){
    return (
        <>
    <section id="projects" className="projects">

        <h2 className="section-title">My Hobbies</h2>

        <div className="projects-grid">

            <div className="projects-card">
                <img src={watty} alt=""/>
                <h3>Wattpad</h3>
                <p>Peace</p>
               
                <div className="btn-group">
                 <a href="https://www.wattpad.com/">
                    <div className="btn">view</div>
                </a>
                </div>
            </div>

            <div className="projects-card">
                <img src={roblox} alt=""/>
                <h3>Roblox</h3>
                <p>Peace</p>
               
                <div className="btn-group">
                <a href="https://www.roblox.com/">
                    <div className="btn">view</div>
                </a>
                </div>
            </div>

            <div className="projects-card">
                <img src={tiktok} alt=""/>
                <h3>TikTok</h3>
                <p>Peace</p>
              
                <div className="btn-group">
                <a href="https://www.tiktok.com">
                    <div className="btn">view</div>
                </a>
                </div>
            </div>

        </div>
    </section>
    </>
    )
}
export default Hobbies