import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SiteLayout from "@/components/SiteLayout";
import HomeHero from "@/components/HomeHero";
import { ArrowRight, Home, Dumbbell, TreePine, MapPin } from "lucide-react";

import interiorsImg from "@/assets/onepark_interiors_02.jpg";
import homepageImg from "@/assets/onepark_homepage_05.jpg";
import amenitiesImg from "@/assets/onepark_amenities_02.jpg";
import gymImg from "@/assets/onepark_homepage_04.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
  }),
};

const Index = () => {
  return (
    <SiteLayout>
      <HomeHero />

      {/* Community in Bloom */}
      <section className="section-padding bg-section-alt">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              custom={0}
              variants={fadeUp}
            >
              <p className="text-xs uppercase tracking-[0.25em] font-bold text-secondary mb-4">
                A Community in Bloom
              </p>
              <h2 className="heading-section text-foreground mb-6">
                You Will Flourish Here
              </h2>
              <p className="text-body text-muted-foreground mb-6">
                With a wide selection of 1, 2, & 3 bedroom residences—recently completed and ready for move in—there is a home for everyone.
              </p>
              <p className="text-body text-muted-foreground mb-8">
                Experience convenient and contemporary living at One Park. All homes have large, livable floorplans—perfect for any family of any size.
              </p>
              <Link to="/interiors">
                <Button variant="cta" size="lg">
                  Explore Interiors <ArrowRight size={16} />
                </Button>
              </Link>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              custom={1}
              variants={fadeUp}
              className="relative"
            >
              <img
                src={interiorsImg}
                alt="Bright modern living room with floor-to-ceiling windows"
                className="rounded-lg shadow-2xl w-full object-cover aspect-[4/3]"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            custom={0}
            variants={fadeUp}
            className="text-center mb-16"
          >
            <p className="text-xs uppercase tracking-[0.25em] font-bold text-secondary mb-4">
              1, 2 & 3 Bedroom Move-in Ready Homes
            </p>
            <h2 className="heading-section text-foreground max-w-3xl mx-auto">
              One Park is Move-In Ready: With 1, 2, & 3 Bedroom Homes and Room to Grow
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Home size={28} />,
                title: "Modern Interiors",
                desc: "Experience convenient and contemporary living with large, livable floorplans perfect for any family of any size.",
                link: "/interiors",
              },
              {
                icon: <TreePine size={28} />,
                title: "Private Park",
                desc: "With ample greenspace and beautifully landscaped gardens, One Park is the epitome of well-being and self-care.",
                link: "/amenities",
              },
              {
                icon: <MapPin size={28} />,
                title: "Central Richmond",
                desc: "Across the street from Richmond Centre with shopping, dining, and entertainment all within steps.",
                link: "/location",
              },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                custom={i}
                variants={fadeUp}
              >
                <Link
                  to={card.link}
                  className="group block bg-card border border-border rounded-xl p-8 hover:shadow-xl hover:border-primary/20 transition-all duration-500 h-full"
                >
                  <div className="w-14 h-14 rounded-lg bg-accent flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    {card.icon}
                  </div>
                  <h3 className="heading-sub text-foreground mb-3">{card.title}</h3>
                  <p className="text-body-sm text-muted-foreground">{card.desc}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Highlight */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              custom={1}
              variants={fadeUp}
              className="order-2 lg:order-1"
            >
              <img
                src={homepageImg}
                alt="Modern terraced towers of One Park Living"
                className="rounded-lg shadow-2xl w-full object-cover aspect-[4/3]"
              />
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              custom={0}
              variants={fadeUp}
              className="order-1 lg:order-2"
            >
              <p className="text-xs uppercase tracking-[0.25em] font-bold text-secondary mb-4">
                Prime Location
              </p>
              <h2 className="heading-section mb-6">
                Across the Street from Richmond Centre
              </h2>
              <p className="text-body text-primary-foreground/80 mb-8">
                Experience the best of city living with close proximity to all Richmond Centre has to offer—with a shop for every taste—all while revelling in the calm of parkside living.
              </p>
              <Link to="/location">
                <Button variant="hero" size="lg">
                  Explore Location <ArrowRight size={16} />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Amenities Highlight */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              custom={0}
              variants={fadeUp}
            >
              <p className="text-xs uppercase tracking-[0.25em] font-bold text-secondary mb-4">
                Well-Being Built In
              </p>
              <h2 className="heading-section text-foreground mb-6">
                An Ecosystem of Amenities
              </h2>
              <p className="text-body text-muted-foreground mb-8">
                With ample greenspace, an international grocery store—and a well-equipped gym, sauna, and steam room built in—One Park is the epitome of well-being and self-care.
              </p>
              <Link to="/amenities">
                <Button variant="cta" size="lg">
                  View Amenities <ArrowRight size={16} />
                </Button>
              </Link>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              custom={1}
              variants={fadeUp}
              className="grid grid-cols-2 gap-4"
            >
              <img
                src={amenitiesImg}
                alt="Landscaped courtyard at One Park"
                className="rounded-lg shadow-xl w-full object-cover aspect-square"
              />
              <img
                src={gymImg}
                alt="State-of-the-art fitness centre at One Park"
                className="rounded-lg shadow-xl w-full object-cover aspect-square"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section-padding bg-secondary">
        <div className="container-custom text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
            variants={fadeUp}
          >
            <h2 className="heading-section text-secondary-foreground mb-4">
              Now Selling
            </h2>
            <p className="text-body text-secondary-foreground/85 max-w-2xl mx-auto mb-8">
              For more information on One Park's 1, 2, & 3 bedroom homes, please register today.
            </p>
            <Link to="/contact">
              <Button
                variant="hero-outline"
                size="xl"
                className="border-secondary-foreground/80 text-secondary-foreground hover:bg-secondary-foreground/10"
              >
                Register Now
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default Index;
