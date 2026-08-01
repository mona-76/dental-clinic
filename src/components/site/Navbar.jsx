import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import Logo from "./Logo";
import { clinic } from "../../lib/clinic";
import "../../styles/navbar.css";

const links = [
  { label: "Why Lumina", href: "#why" },
  { label: "Treatments", href: "#services" },
  { label: "Our Doctors", href: "#doctors" },
  { label: "Technology", href: "#technology" },
  { label: "Smiles", href: "#gallery" },
  { label: "FAQ", href: "#faq" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }

    onScroll();

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
  <header className={`navbar ${scrolled ? "scrolled" : ""}`}>

    <div className="navbar-container">

      {/* Logo */}

      <div className="navbar-logo">
        <Logo />
      </div>

      {/* Desktop Menu */}

      <nav className="navbar-links">

        {links.map((link) => (

          <a
            key={link.label}
            href={link.href}
            className="nav-link"
          >
            {link.label}
          </a>

        ))}

      </nav>

      {/* Right Side */}

      <div className="navbar-right">

        <a
          href={`tel:${clinic.phone}`}
          className="phone-btn"
        >
          <Phone size={18} />
          {clinic.phone}
        </a>

        <a
          href="#booking"
          className="appointment-btn"
        >
          Book Appointment
        </a>

        <button
          className="menu-btn"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>

      </div>

    </div>

    {/* Mobile Menu */}

    {open && (

      <div className="mobile-menu">

        {links.map((link) => (

          <a
            key={link.label}
            href={link.href}
            onClick={() => setOpen(false)}
          >
            {link.label}
          </a>

        ))}

        <a
          href="#booking"
          className="mobile-book-btn"
          onClick={() => setOpen(false)}
        >
          Book Appointment
        </a>

      </div>

    )}

  </header>
);
}

export default Navbar;