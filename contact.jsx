function Contact(){
    return(
        <div className="contact-container">
         <div className="contact-form">
            <h2>Contact Us</h2>
            <input type="text" placeholder="Name"/>
            <input type="email" placeholder="Email"/>
            <textarea placeholder="Message"></textarea>
            <button>Send</button>
            </div>

        </div>
    );
}
export default Contact;