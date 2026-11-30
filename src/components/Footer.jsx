import { Utensils, Heart } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="brand footer-brand">
        <Utensils size={24} />
        <span>Spice Garden</span>
      </a>

      <p>Authentic flavours, unforgettable memories.</p>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Spice Garden.</span>
        <span>Made with <Heart size={14} fill="currentColor" /> in India</span>
      </div>
    </footer>
  );
}

export default Footer;