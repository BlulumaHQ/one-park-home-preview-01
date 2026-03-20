import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SiteLayout from "@/components/SiteLayout";
import { ArrowRight, BedDouble, Bath, Maximize } from "lucide-react";

import heroImg from "@/assets/onepark_interiors_04.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
  }),
};

const plans = [
  { beds: 1, baths: 1, sqft: "525–618", label: "One Bedroom", desc: "Efficient and elegant layouts ideal for professionals and couples." },
  { beds: 2, baths: 2, sqft: "780–930", label: "Two Bedroom", desc: "Spacious homes with open living areas and generous closet space." },
  { beds: 3, baths: 2, sqft: "1,050–1,200", label: "Three Bedroom", desc: "Room to grow with expansive layouts perfect for families." },
];

const FloorplansPage = () => {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${heroImg})` }} />
        <div className="absolute inset-0 bg-primary/65" />
        <div className="relative z-10 container-custom text-center text-primary-foreground pt-24">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="heading-display mb-4">
            Floorplans
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="text-body text-primary-foreground/85 max-w-2xl mx-auto">
            With a wide selection of 1, 2, & 3 bedroom residences—recently completed and ready for move in—there is a home for everyone.
          </motion.p>
        </div>
      </section>

      {/* Plans */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp} className="text-center mb-16">
            <p className="text-xs uppercase tracking-[0.25em] font-bold text-secondary mb-4">Move-In Ready</p>
            <h2 className="heading-section text-foreground max-w-3xl mx-auto">
              Find Your Perfect Home
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.label}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                custom={i}
                variants={fadeUp}
                className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-xl hover:border-primary/20 transition-all duration-500 group"
              >
                <div className="bg-primary p-8 text-primary-foreground text-center group-hover:bg-primary/90 transition-colors">
                  <h3 className="text-2xl font-extrabold mb-1">{plan.label}</h3>
                  <p className="text-sm text-primary-foreground/70">{plan.sqft} sq ft</p>
                </div>
                <div className="p-8">
                  <div className="flex justify-center gap-8 mb-6">
                    <div className="flex items-center gap-2 text-foreground">
                      <BedDouble size={20} className="text-primary" />
                      <span className="text-sm font-semibold">{plan.beds} Bed</span>
                    </div>
                    <div className="flex items-center gap-2 text-foreground">
                      <Bath size={20} className="text-primary" />
                      <span className="text-sm font-semibold">{plan.baths} Bath</span>
                    </div>
                    <div className="flex items-center gap-2 text-foreground">
                      <Maximize size={20} className="text-primary" />
                      <span className="text-sm font-semibold">{plan.sqft}</span>
                    </div>
                  </div>
                  <p className="text-body-sm text-muted-foreground text-center mb-6">{plan.desc}</p>
                  <Link to="/contact" className="block">
                    <Button variant="cta" size="lg" className="w-full">
                      Inquire Now
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-secondary">
        <div className="container-custom text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp}>
            <h2 className="heading-section text-secondary-foreground mb-4">Ready to Move In?</h2>
            <p className="text-body text-secondary-foreground/85 max-w-2xl mx-auto mb-8">
              For more information on One Park's 1, 2, & 3 bedroom homes, please register today.
            </p>
            <Link to="/contact">
              <Button variant="hero-outline" size="xl" className="border-secondary-foreground/80 text-secondary-foreground hover:bg-secondary-foreground/10">
                Register Now <ArrowRight size={16} />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default FloorplansPage;
