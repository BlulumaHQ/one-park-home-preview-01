import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SiteLayout from "@/components/SiteLayout";
import { ArrowRight } from "lucide-react";

import interiorsImg1 from "@/assets/onepark_interiors_02.jpg";
import interiorsImg2 from "@/assets/onepark_interiors_04.jpg";
import interiorsImg3 from "@/assets/onepark_interiors_05.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
  }),
};

const InteriorsPage = () => {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${interiorsImg3})` }} />
        <div className="absolute inset-0 bg-primary/65" />
        <div className="relative z-10 container-custom text-center text-primary-foreground pt-24">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="heading-display mb-4"
          >
            Interiors
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-body text-primary-foreground/85 max-w-2xl mx-auto"
          >
            Experience convenient and contemporary living at One Park. All homes have large, livable floorplans—perfect for any family of any size.
          </motion.p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp} className="text-center mb-16">
            <p className="text-xs uppercase tracking-[0.25em] font-bold text-secondary mb-4">Contemporary Design</p>
            <h2 className="heading-section text-foreground max-w-3xl mx-auto">
              Thoughtfully Designed for Modern Living
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp}>
              <img src={interiorsImg1} alt="Bright living room with panoramic views" className="rounded-lg shadow-xl w-full object-cover aspect-[4/3]" />
              <h3 className="heading-sub text-foreground mt-6 mb-2">Open-Concept Living</h3>
              <p className="text-body-sm text-muted-foreground">
                Sun-filled living spaces with floor-to-ceiling windows offering sweeping views of the surrounding parkland and cityscape.
              </p>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} variants={fadeUp}>
              <img src={interiorsImg2} alt="Modern kitchen and dining area" className="rounded-lg shadow-xl w-full object-cover aspect-[4/3]" />
              <h3 className="heading-sub text-foreground mt-6 mb-2">Designer Kitchens</h3>
              <p className="text-body-sm text-muted-foreground">
                Gourmet kitchens feature premium integrated appliances, stone countertops, and elegant cabinetry designed for everyday living.
              </p>
            </motion.div>
          </div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp}>
            <img src={interiorsImg3} alt="Stylish living space with curated furnishings" className="rounded-lg shadow-xl w-full object-cover aspect-[21/9]" />
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding bg-section-alt">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp}>
              <p className="text-xs uppercase tracking-[0.25em] font-bold text-secondary mb-4">Quality Finishes</p>
              <h2 className="heading-section text-foreground mb-6">Every Detail Considered</h2>
              <ul className="space-y-4 text-body text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-secondary mt-2.5 flex-shrink-0" />
                  Engineered hardwood flooring throughout
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-secondary mt-2.5 flex-shrink-0" />
                  Floor-to-ceiling windows with abundant natural light
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-secondary mt-2.5 flex-shrink-0" />
                  Premium stone countertops and backsplash
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-secondary mt-2.5 flex-shrink-0" />
                  Integrated European appliance package
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-secondary mt-2.5 flex-shrink-0" />
                  Spacious private balconies and terraces
                </li>
              </ul>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} variants={fadeUp}>
              <img src={interiorsImg2} alt="Kitchen details" className="rounded-lg shadow-2xl w-full object-cover aspect-[4/3]" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container-custom text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp}>
            <h2 className="heading-section mb-4">See the Interiors in Person</h2>
            <p className="text-body text-primary-foreground/80 mb-8">
              Visit our Presentation Centre to experience the quality and craftsmanship firsthand.
            </p>
            <Link to="/contact">
              <Button variant="hero" size="xl">Register Now <ArrowRight size={16} /></Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default InteriorsPage;
