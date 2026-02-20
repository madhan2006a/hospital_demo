import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-[#1e293b] text-white">
    <div className="container mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
      {/* Brand */}
      <div className="md:col-span-1">
        <div className="flex flex-col items-start mb-6">
          <div className="mb-2">
            <img src="/logo.svg" alt="Sukoon Health Centre Logo" className="h-12 w-auto brightness-0 invert" />
          </div>
          <div className="leading-tight">
            <span className="font-bold text-xl tracking-widest uppercase">Sukoon</span>
            <span className="block text-[10px] text-white/50 tracking-wider">HEALTH CENTRE</span>
          </div>
        </div>
        <p className="text-sm text-white/60 leading-relaxed mb-6">
          Providing expert healthcare and specialized medical treatments. Dedicated to your wellness and recovery.
        </p>
      </div>

      {/* Quick Links */}
      <div>
        <h4 className="font-bold text-lg mb-6">Quick Links</h4>
        <ul className="space-y-4 text-sm text-white/60">
          {[
            { to: "/", label: "Home" },
            { to: "/about", label: "About Us" },
            { to: "/conditions", label: "Conditions" },
            { to: "/treatments", label: "Treatments" },
            { to: "/gallery", label: "Gallery" },
          ].map((l) => (
            <li key={l.label}>
              <Link to={l.to} className="hover:text-[#0066cc] transition-colors">{l.label}</Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Services */}
      <div>
        <h4 className="font-bold text-lg mb-6">Our Services</h4>
        <ul className="space-y-4 text-sm text-white/60">
          <li>Spine & Pain Care</li>
          <li>General Medicine</li>
          <li>Advanced Diagnostics</li>
          <li>Rehabilitation</li>
          <li>Emergency Care</li>
        </ul>
      </div>

      {/* Contact */}
      <div>
        <h4 className="font-bold text-lg mb-6">Contact Us</h4>
        <ul className="space-y-4 text-sm text-white/60">
          <li className="flex items-start gap-3">
            <MapPin size={18} className="shrink-0 text-[#0066cc]" />
            <span>Kokapet, Hyderabad, <br />Telangana – 500075</span>
          </li>
          <li className="flex items-center gap-3">
            <Phone size={18} className="shrink-0 text-[#0066cc]" />
            <a href="tel:+917695967955" className="hover:text-white transition-colors">+91 76959 67955</a>
          </li>
          <li className="flex items-center gap-3">
            <Mail size={18} className="shrink-0 text-[#0066cc]" />
            <a href="mailto:madhanappuraj0fficial@gmail.com" className="hover:text-white transition-colors">madhanappuraj0fficial@gmail.com</a>
          </li>
        </ul>
      </div>
    </div>

    <div className="border-t border-white/5 text-center text-xs py-8 text-white/40">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <span>© {new Date().getFullYear()} Sukoon Health Centre. All rights reserved.</span>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
