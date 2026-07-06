import "./Contact.css";
import GoogleMap from "../components/GoogleMap";
import Whatsapp from "../components/Whatsapp";

const Contact = () => {
  return (
    <section className="contact-section">
      <div className="container">
        <div className="section-title">
          <span>CONTACT US</span>
          <h2>Let’s Build Something Amazing Together</h2>
          <p>
            Reach out to discuss your next website, brand refresh, or digital
            marketing project. We’re ready to help you grow online.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-details">
            <div className="contact-card">
              <h3>Contact Information</h3>
              <p>
                Our team is available to answer questions, review your needs,
                and provide a custom proposal for your project.
              </p>
              <div className="contact-item">
                <strong>Office</strong>
                <p>123 Digital Avenue, San Francisco, CA 94103</p>
              </div>
              <div className="contact-item">
                <strong>Email</strong>
                <p>hello@webagency.com</p>
              </div>
              <div className="contact-item">
                <strong>Phone</strong>
                <p>+1 (415) 555-0123</p>
              </div>
              <div className="contact-item">
                <strong>WhatsApp</strong>
                <p>
                  <a
                    href="https://wa.me/14155550123?text=Hello%20Web%20Agency%2C%20I%20would%20like%20to%20discuss%20a%20project"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Chat on WhatsApp
                  </a>
                </p>
              </div>
            </div>

            <div className="contact-form-card">
              <h3>Send Us a Message</h3>
              <form className="contact-form">
                <div className="form-row">
                  <label>
                    Name
                    <input type="text" placeholder="Your name" />
                  </label>
                  <label>
                    Email
                    <input type="email" placeholder="Your email" />
                  </label>
                </div>
                <label>
                  Subject
                  <input type="text" placeholder="Project subject" />
                </label>
                <label>
                  Message
                  <textarea rows="6" placeholder="Tell us about your project"></textarea>
                </label>
                <button type="submit">Send Message</button>
              </form>
            </div>
          </div>

          <div className="contact-map">
            <GoogleMap />
          </div>
        </div>
      </div>
      <Whatsapp />
    </section>
  );
};

export default Contact