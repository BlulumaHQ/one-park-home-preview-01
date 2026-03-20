import { Link } from "react-router-dom";
import { Phone, MapPin, Clock } from "lucide-react";
import logo from "@/assets/onepark-logo.svg";

const footerNav = [
  { label: "Home", path: "/" },
  { label: "Location", path: "/location" },
  { label: "Interiors", path: "/interiors" },
];

const footerNav2 = [
  { label: "Amenities", path: "/amenities" },
  { label: "Floorplans", path: "/floorplans" },
  { label: "Contact", path: "/contact" },
];

const SiteFooter = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-6">
          {/* Col 1: Logo + desc */}
          <div className="lg:col-span-1">
            <img
              src={logo}
              alt="One Park Living"
              className="h-[55px] w-auto mb-5"
            />
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Three Terraced Towers Encircling a Private Park in Central Richmond.
            </p>
          </div>

          {/* Col 2: Spacer */}
          <div className="hidden lg:block" />

          {/* Col 3: Navigation */}
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-widest mb-5 text-primary-foreground/50">
              Explore
            </h4>
            <ul className="space-y-3">
              {footerNav.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Secondary */}
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-widest mb-5 text-primary-foreground/50">
              Discover
            </h4>
            <ul className="space-y-3">
              {footerNav2.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: Contact */}
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-widest mb-5 text-primary-foreground/50">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-primary-foreground/70">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                8071 Park Rd, Richmond, BC
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="flex-shrink-0" />
                <a href="tel:604-821-8883" className="hover:text-primary-foreground transition-colors">
                  604-821-8883
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="flex-shrink-0" />
                <a href="tel:604-565-2836" className="hover:text-primary-foreground transition-colors">
                  604-565-2836
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Clock size={16} className="mt-0.5 flex-shrink-0" />
                Open Daily 12–5pm<br />Closed Fridays
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container-custom py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-primary-foreground/50 text-center md:text-left">
            © {year} One Park Living. All rights reserved. |{" "}
            Web Design by{" "}
            <a
              href="https://bluluma.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary-foreground/70 transition-colors"
            >
              Bluluma
            </a>
          </p>
          <div className="flex gap-4 text-xs text-primary-foreground/50">
            <span>Privacy Policy</span>
            <span>Disclaimer</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
