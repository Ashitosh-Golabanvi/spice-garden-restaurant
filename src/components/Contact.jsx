import { MapPin, Phone, Clock, MessageCircle } from "lucide-react";

function Contact() {
  const phone = "919999999999";
  const message = encodeURIComponent(
    "Hello Spice Garden! I would like to know more about your restaurant."
  );

  return (
    <section className="section contact-section" id="contact">
      <div className="section-heading">
        <span className="eyebrow">COME VISIT US</span>
        <h2>We'd Love to Serve You</h2>
        <p>Good food is always better when shared.</p>
      </div>

      <div className="contact-grid">
        <div className="contact-card">
          <MapPin />
          <h3>Our Location</h3>
          <p>Replace with your restaurant address, Sankeshwar, Karnataka.</p>
        </div>

        <div className="contact-card">
          <Phone />
          <h3>Call Us</h3>
          <p>+91 99999 99999</p>
        </div>

        <div className="contact-card">
          <Clock />
          <h3>Opening Hours</h3>
          <p>Monday – Sunday</p>
          <p>11:00 AM – 10:30 PM</p>
        </div>
      </div>

      <a
        className="primary-button whatsapp-button"
        href={`https://wa.me/${phone}?text=${message}`}
        target="_blank"
        rel="noreferrer"
      >
        <MessageCircle size={19} />
        Chat on WhatsApp
      </a>
    </section>
  );
}

export default Contact;