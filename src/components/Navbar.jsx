import { useState } from "react";
import { Menu as MenuIcon, X, Utensils } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Our Menu", "#menu"],
    ["Gallery", "#gallery"],
    ["Contact", "#contact"],
  ];

  return (
    <header className="navbar">
      <a href="#home" className="brand">
        <Utensils size={27} />
        <span>Spice Garden</span>
      </a>

      <button
        className="mobile-menu"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X /> : <MenuIcon />}
      </button>

      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setMenuOpen(false)}>
            {label}
          </a>
        ))}
        <a href="#contact" className="nav-button" onClick={() => setMenuOpen(false)}>
          Visit Us
        </a>
      </nav>
    </header>
  );
}

export default Navbar;