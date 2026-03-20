import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import SiteLayout from "@/components/SiteLayout";
import { Phone, MapPin, Clock, Mail } from "lucide-react";

import heroImg from "@/assets/onepark_homepage_05.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
  }),
};

const ContactPage = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    bedrooms: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${heroImg})` }} />
        <div className="absolute inset-0 bg-primary/65" />
        <div className="relative z-10 container-custom text-center text-primary-foreground pt-24">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="heading-display mb-4">
            Contact
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="text-body text-primary-foreground/85 max-w-2xl mx-auto">
            For more information on One Park's 1, 2, & 3 bedroom homes, please register today.
          </motion.p>
        </div>
      </section>

      {/* Form + Info */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Form */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp} className="lg:col-span-3">
              <h2 className="heading-section text-foreground mb-2">Register Now</h2>
              <p className="text-body text-muted-foreground mb-8">Fill out the form below and our team will be in touch.</p>

              {submitted ? (
                <div className="bg-accent rounded-xl p-12 text-center">
                  <h3 className="heading-sub text-foreground mb-3">Thank You!</h3>
                  <p className="text-body text-muted-foreground">
                    We've received your inquiry and will be in touch shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="text-sm font-semibold text-foreground mb-1.5 block">First Name *</label>
                      <Input
                        required
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        className="h-12"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-foreground mb-1.5 block">Last Name *</label>
                      <Input
                        required
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        className="h-12"
                      />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="text-sm font-semibold text-foreground mb-1.5 block">Email *</label>
                      <Input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="h-12"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-foreground mb-1.5 block">Phone</label>
                      <Input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="h-12"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-foreground mb-1.5 block">Interested In</label>
                    <select
                      value={formData.bedrooms}
                      onChange={(e) => setFormData({ ...formData, bedrooms: e.target.value })}
                      className="w-full h-12 rounded-md border border-input bg-background px-3 text-sm text-foreground"
                    >
                      <option value="">Select bedrooms...</option>
                      <option value="1">1 Bedroom</option>
                      <option value="2">2 Bedroom</option>
                      <option value="3">3 Bedroom</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-foreground mb-1.5 block">Message</label>
                    <Textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>
                  <Button type="submit" variant="cta" size="xl" className="w-full md:w-auto">
                    Register Now
                  </Button>
                </form>
              )}
            </motion.div>

            {/* Contact Info */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} variants={fadeUp} className="lg:col-span-2">
              <div className="bg-primary rounded-xl p-8 text-primary-foreground">
                <h3 className="heading-sub mb-6">Presentation Centre</h3>
                <ul className="space-y-5">
                  <li className="flex items-start gap-3">
                    <MapPin size={20} className="mt-0.5 flex-shrink-0 text-secondary" />
                    <div>
                      <p className="font-semibold text-sm">Address</p>
                      <p className="text-sm text-primary-foreground/75">8071 Park Rd, Richmond, BC</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone size={20} className="mt-0.5 flex-shrink-0 text-secondary" />
                    <div>
                      <p className="font-semibold text-sm">Phone</p>
                      <p className="text-sm text-primary-foreground/75">
                        <a href="tel:604-821-8883" className="hover:text-primary-foreground">604-821-8883</a>
                      </p>
                      <p className="text-sm text-primary-foreground/75">
                        <a href="tel:604-565-2836" className="hover:text-primary-foreground">604-565-2836</a>
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock size={20} className="mt-0.5 flex-shrink-0 text-secondary" />
                    <div>
                      <p className="font-semibold text-sm">Hours</p>
                      <p className="text-sm text-primary-foreground/75">Open Daily 12–5pm</p>
                      <p className="text-sm text-primary-foreground/75">Closed Fridays</p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Map embed */}
              <div className="mt-6 rounded-xl overflow-hidden shadow-lg">
                <iframe
                  title="One Park Living Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2609.8!2d-123.1365!3d49.1665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z8071+Park+Rd+Richmond+BC!5e0!3m2!1sen!2sca!4v1"
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default ContactPage;
