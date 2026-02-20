import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/conditions", label: "Conditions" },
  { to: "/treatments", label: "Treatments" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      {/* Top bar */}
      <div className="bg-white border-b text-muted-foreground text-[11px] sm:text-sm py-2 px-4 shadow-sm">
        <div className="container mx-auto flex items-center justify-end gap-2 sm:gap-6 font-medium">
          <div className="flex items-center gap-2">
            <Phone size={12} className="text-[#0066cc]" />
            <a href="tel:+917695967955" className="hover:text-[#0066cc] transition-colors font-bold">+91 76959 67955</a>
          </div>
          <Link to="/appointment" className="hidden lg:block">
            <Button size="sm" className="bg-[#0066cc] hover:bg-[#0052a3] text-white font-semibold rounded-md transition-all h-8 text-xs">
              Book Appointment
            </Button>
          </Link>
        </div>
      </div>

      {/* Main navbar */}
      <nav className="bg-card shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex flex-col items-center">
            <div className="mb-1">
              <img src="/logo.svg" alt="Sukoon Health Centre Logo" className="h-10 w-auto" />
            </div>
            <div className="leading-tight text-center">
              <span className="font-bold text-[10px] text-[#1e293b] tracking-widest uppercase">Sukoon Health Centre</span>
            </div>
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                className={`text-sm font-medium transition-colors ${location.pathname === l.to
                  ? "text-[#0066cc]"
                  : "text-muted-foreground hover:text-[#0066cc]"
                  }`}
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* mobile toggle */}
          <div className="flex items-center lg:hidden">
            <button
              className="p-2 text-muted-foreground"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t bg-card pb-4">
            {navLinks.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                onClick={() => setMobileOpen(false)}
                className={`block px-6 py-3 text-sm border-b ${location.pathname === l.to
                  ? "text-[#0066cc] font-semibold bg-primary/5"
                  : "text-muted-foreground hover:text-[#0066cc]"
                  }`}
              >
                {l.label}
              </Link>
            ))}
            <div className="px-6 pt-4">
              <Link to="/appointment" onClick={() => setMobileOpen(false)}>
                <Button className="w-full bg-[#0066cc] text-white" size="sm">Book Appointment</Button>
              </Link>
            </div>
          </div>
        )}
      </nav>

    </>
  );
};

export default Navbar;
