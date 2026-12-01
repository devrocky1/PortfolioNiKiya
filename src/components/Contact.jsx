import { useState } from 'react'

function Contact(){
    const [message, setMessage] = useState('')

    const subject = encodeURIComponent('Message from your portfolio')
    const body = encodeURIComponent(message)

    return(
        <>
        <section className="contact" id="contact">
            <div className="input-box">
                <h2 className="section-title">Contact Me</h2>

                <div className="input">
                    <i className="fa-regular fa-envelope"></i>
                    <input
                        type="text"
                        placeholder="message me"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                    />
                </div>

                <a href={`mailto:rokia.gemarino@cvsu.edu.ph?subject=${subject}&body=${body}`}>
                    <div className="btn">Send</div>
                </a>
            </div>
        </section>
        </>
    )
}

export default Contact