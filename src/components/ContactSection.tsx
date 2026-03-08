import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Thank you!", description: "We'll get back to you within 24 hours." });
    setFormData({ name: "", phone: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 bg-section-dark">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary font-medium text-sm tracking-widest uppercase">Get In Touch</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-6 text-section-dark-foreground">
              Let's Build Your <span className="text-primary">Dream Space</span>
            </h2>
            <p className="text-section-dark-foreground/60 mb-10 max-w-md">
              Ready to transform your space? Contact us for a free consultation. We'd love to hear about your project.
            </p>

            <div className="space-y-6">
              {[
                { icon: Phone, label: "Call Us", value: "+91 9XXXXXXXXX", href: "tel:+919XXXXXXXXX" },
                { icon: Mail, label: "Email Us", value: "info@cowboyarchitect.com", href: "mailto:info@cowboyarchitect.com" },
                { icon: MapPin, label: "Visit Us", value: "Pune, Maharashtra, India", href: "#" },
              ].map((item) => (
                <a key={item.label} href={item.href} className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-section-dark-foreground/50 text-xs uppercase tracking-wider">{item.label}</div>
                    <div className="text-section-dark-foreground font-medium">{item.value}</div>
                  </div>
                </a>
              ))}
            </div>

            <a
              href="https://wa.me/919XXXXXXXXX?text=Hi%2C%20I%27m%20interested%20in%20your%20architecture%20services"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-block"
            >
              <Button variant="default" size="lg" className="gap-2">
                <MessageCircle className="w-5 h-5" /> Chat on WhatsApp
              </Button>
            </a>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-lg p-8 space-y-5"
          >
            <h3 className="font-display text-xl font-semibold mb-2">Request a Free Quote</h3>
            <Input
              placeholder="Your Name *"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
            <Input
              placeholder="Phone Number *"
              required
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
            <Input
              placeholder="Email Address"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
            <Textarea
              placeholder="Tell us about your project..."
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            />
            <Button type="submit" size="lg" className="w-full gap-2">
              Send Enquiry <Send className="w-4 h-4" />
            </Button>
            <p className="text-muted-foreground text-xs text-center">We respond within 24 hours. No spam, ever.</p>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
