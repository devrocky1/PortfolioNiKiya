import image2 from '../assets/image2.jpg'
function Experience(){
   return(
        <>
        <section id="experience" className="experience">

        <h2 className="section-title">Experience</h2>

        <div className="experience-info">

            <div className="grid">

                <div className="grid-card">
                    <i className="fa-solid fa-code"></i>
                    <span>Programming</span>
                    <h3>C++, Java, C#</h3>
                    <p>word game</p>
                    <p>clash of cards</p>
                    <p>simon says</p>
                </div>

                <div className="grid-card">
                    <i className="fa-solid fa-globe"></i>
                    <span>Web Development</span>
                    <h3>HTML, CSS, JavaScript, React</h3>
                    <p>This Portfolio</p>
                </div>

                <div className="grid-card">
                    <i className="fa-solid fa-microchip"></i>
                    <span>Hardware</span>
                    <h3>Arduino and TinkerCAD</h3>
                    <p>LED circuits and a traffic light</p>
                </div>

                <div className="grid-card">
                    <i className="fa-solid fa-code-branch"></i>
                    <span>Tools</span>
                    <h3>Git, GitHub and Vercel</h3>
                    <p>Version control and deployment</p>
                </div>
            </div>

            <img src={image2} alt=""/>

        </div>
    </section>
        </>
    )
}
export default Experience