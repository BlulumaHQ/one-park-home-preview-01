import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SiteLayout from "@/components/SiteLayout";
import { ArrowRight, Dumbbell, Waves, TreePine, ShoppingBag, Bike, Coffee } from "lucide-react";

import amenitiesHero from "@/assets/amenities-hero.jpg";
import gymImg from "@/assets/onepark_homepage_04.jpg";
import courtyard from "@/assets/onepark_amenities_02.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
  }),
};

const amenities = [
  { icon: <Dumbbell size={28} />, title: "Fitness Centre", desc: "A well-equipped gym with state-of-the-art equipment for your daily workout." },
  { icon: <Waves size={28} />, title: "Sauna & Steam Room", desc: "Relax and rejuvenate with built-in sauna and steam room facilities." },
  { icon: <TreePine size={28} />, title: "Private Park", desc: "Beautifully landscaped private park at the heart of the community." },
  { icon: <ShoppingBag size={28} />, title: "Sungiven Foods", desc: "An international grocery store right at your doorstep for everyday convenience." },
  { icon: <Bike size={28} />, title: "Bike Storage", desc: "Secure bike storage facilities for cycling enthusiasts." },
  { icon: <Coffee size={28} />, title: "Lounge Areas", desc: "Thoughtfully designed communal spaces for relaxation and socializing." },
];

const AmenitiesPage = () => {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${amenitiesHero})` }} />
        <div className="absolute inset-0 bg-primary/65" />
        <div className="relative z-10 container-custom text-center text-primary-foreground pt-24">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="heading-display mb-4">
            Amenities
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="text-body text-primary-foreground/85 max-w-2xl mx-auto">
            An Ecosystem of Amenities, with Everything You Need: Sungiven Foods, the Wellness Wing, and More
          </motion.p>
        </div>
      </section>

      {/* Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp} className="text-center mb-16">
            <p className="text-xs uppercase tracking-[0.25em] font-bold text-secondary mb-4">Well-Being Built In</p>
            <h2 className="heading-section text-foreground max-w-3xl mx-auto">
              Everything You Need, Right at Home
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {amenities.map((item, i) => (
              <motion.div
                key={item.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                custom={i}
                variants={fadeUp}
                className="bg-card border border-border rounded-xl p-8 hover:shadow-lg hover:border-primary/20 transition-all duration-500"
              >
                <div className="w-14 h-14 rounded-lg bg-accent flex items-center justify-center text-primary mb-6">
                  {item.icon}
                </div>
                <h3 className="heading-sub text-foreground mb-3">{item.title}</h3>
                <p className="text-body-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Images */}
      <section className="section-padding bg-section-alt">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp}>
              <img src={gymImg} alt="Fitness centre with modern equipment" className="rounded-lg shadow-xl w-full object-cover aspect-[4/3]" />
              <h3 className="heading-sub text-foreground mt-6 mb-2">The Wellness Wing</h3>
              <p className="text-body-sm text-muted-foreground">
                A fully equipped fitness centre with gym, sauna, and steam room—your personal wellness destination.
              </p>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} variants={fadeUp}>
              <img src={courtyard} alt="Landscaped courtyard with pathways" className="rounded-lg shadow-xl w-full object-cover aspect-[4/3]" />
              <h3 className="heading-sub text-foreground mt-6 mb-2">Landscaped Grounds</h3>
              <p className="text-body-sm text-muted-foreground">
                Beautifully designed outdoor spaces with walking paths, gardens, and water features for everyday enjoyment.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container-custom text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp}>
            <h2 className="heading-section mb-4">Experience One Park Living</h2>
            <p className="text-body text-primary-foreground/80 mb-8">
              For more information on One Park's 1, 2, & 3 bedroom homes, please register today.
            </p>
            <Link to="/contact"><Button variant="hero" size="xl">Register Now <ArrowRight size={16} /></Button></Link>
          </motion.div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default AmenitiesPage;
