import { FaWhatsapp } from "react-icons/fa";
import "./Whatsapp.css";

const Whatsapp = () => {
  return (
    <div className="whatsapp-banner">
      <div className="whatsapp-content">
        <div>
          <span>Chat with us</span>
          <h3>Have a quick question? Message us on WhatsApp.</h3>
        </div>
        <a
          className="whatsapp-button"
          href="https://wa.me/14155550123?text=Hello%20Web%20Agency%2C%20I%20would%20like%20to%20discuss%20a%20project"
          target="_blank"
          rel="noreferrer"
        >
          <FaWhatsapp /> Message Us
        </a>
      </div>
    </div>
  );
};

export default Whatsapp;
