import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import logo from "@/assets/onepark-logo.svg";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Location", path: "/location" },
  { label: "Interiors", path: "/interiors" },
  { label: "Amenities", path: "/amenities" },
  { label: "Floorplans", path: "/floorplans" },
  { label: "Contact", path: "/contact" },
];

const SiteHeader = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handler = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-md"
          : "bg-transparent"
      )}
    >
      <div className="container-custom flex items-center justify-between h-20 md:h-24">
        <Link to="/" className="flex-shrink-0">
          <img
            src={logo}
            alt="One Park Living"
            className="h-[65px] md:h-[75px] w-auto"
            style={{
              filter: isScrolled ? "brightness(0) saturate(100%) invert(27%) sepia(15%) saturate(2087%) hue-rotate(210deg) brightness(92%) contrast(86%)" : "none",
            }}
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "px-4 py-2 text-sm font-semibold tracking-wide uppercase transition-colors duration-300 rounded-md",
                location.pathname === link.path
                  ? isScrolled ? "text-primary" : "text-primary-foreground"
                  : isScrolled
                    ? "text-foreground/70 hover:text-primary"
                    : "text-primary-foreground/80 hover:text-primary-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/contact">
            <Button variant={isScrolled ? "cta" : "hero"} size="default" className="ml-3">
              Register Now
            </Button>
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={cn(
            "lg:hidden p-2 rounded-md transition-colors",
            isScrolled ? "text-foreground" : "text-primary-foreground"
          )}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="lg:hidden bg-background/98 backdrop-blur-lg border-t border-border shadow-xl">
          <nav className="container-custom py-6 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "px-4 py-3 text-sm font-semibold tracking-wide uppercase rounded-md transition-colors",
                  location.pathname === link.path
                    ? "text-primary bg-accent"
                    : "text-foreground/70 hover:text-primary hover:bg-accent"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link to="/contact" className="mt-2">
              <Button variant="cta" size="lg" className="w-full">
                Register Now
              </Button>
            </Link>
            <a
              href="tel:604-821-8883"
              className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-muted-foreground"
            >
              <Phone size={16} /> 604-821-8883
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default SiteHeader;
