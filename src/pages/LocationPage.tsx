import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SiteLayout from "@/components/SiteLayout";
import { ArrowRight, ShoppingBag, Utensils, Train, TreePine } from "lucide-react";

import locationImg from "@/assets/location-map.jpg";
import homepageImg from "@/assets/onepark_homepage_05.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
  }),
};

const LocationPage = () => {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${homepageImg})` }} />
        <div className="absolute inset-0 bg-primary/65" />
        <div className="relative z-10 container-custom text-center text-primary-foreground pt-24">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="heading-display mb-4"
          >
            Location
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-body text-primary-foreground/85 max-w-2xl mx-auto"
          >
            Across the Street from Richmond Centre, One Park Has Everything You Want: Shopping, Dining, and Entertainment
          </motion.p>
        </div>
      </section>

      {/* Map + Details */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp}>
              <p className="text-xs uppercase tracking-[0.25em] font-bold text-secondary mb-4">Central Richmond</p>
              <h2 className="heading-section text-foreground mb-6">
                Everything Within Reach
              </h2>
              <p className="text-body text-muted-foreground mb-8">
                Experience the best of city living with close proximity to all Richmond Centre has to offer—with a shop for every taste—all while revelling in the calm of parkside living.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                {[
                  { icon: <ShoppingBag size={22} />, label: "Richmond Centre" },
                  { icon: <Utensils size={22} />, label: "Dining & Cafés" },
                  { icon: <Train size={22} />, label: "Transit Access" },
                  { icon: <TreePine size={22} />, label: "Parks & Green Space" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3 text-foreground">
                    <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center text-primary">
                      {item.icon}
                    </div>
                    <span className="text-sm font-semibold">{item.label}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                <strong>Address:</strong> 8071 Park Rd, Richmond, BC
              </p>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} variants={fadeUp}>
              <img src={locationImg} alt="Map of One Park Living location in Richmond BC" className="rounded-lg shadow-2xl w-full" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container-custom text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp}>
            <h2 className="heading-section mb-4">Visit Our Presentation Centre</h2>
            <p className="text-body text-primary-foreground/80 mb-2">Open Daily 12–5pm · Closed Fridays</p>
            <p className="text-body text-primary-foreground/80 mb-8">8071 Park Rd, Richmond, BC</p>
            <Link to="/contact">
              <Button variant="hero" size="xl">Register Now <ArrowRight size={16} /></Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default LocationPage;
