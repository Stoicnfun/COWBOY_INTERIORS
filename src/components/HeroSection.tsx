import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-interior.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0" style={{ background: "var(--hero-overlay)" }} />

      <div className="container relative z-10 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-2 mb-6">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="text-primary font-medium text-sm tracking-widest uppercase">Pune, Maharashtra</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-section-dark-foreground leading-[1.1] mb-6">
            We Design Spaces
            <br />
            That <span className="text-primary">Inspire</span> Life
          </h1>

          <p className="text-lg md:text-xl text-section-dark-foreground/70 max-w-xl mb-10 font-body">
            Pune's trusted architecture & interior design studio. Transforming homes, offices, and commercial spaces into stunning realities.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#contact">
              <Button size="lg" className="text-base px-8 gap-2">
                Get Free Consultation <ArrowRight className="w-4 h-4" />
              </Button>
            </a>
            <a href="#projects">
              <Button variant="outline" size="lg" className="text-base px-8 border-section-dark-foreground/30 text-section-dark-foreground hover:bg-section-dark-foreground/10 hover:text-section-dark-foreground">
                View Our Work
              </Button>
            </a>
          </div>

          <div className="flex gap-12 mt-16">
            {[
              { num: "200+", label: "Projects Delivered" },
              { num: "12+", label: "Years Experience" },
              { num: "98%", label: "Happy Clients" },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
              >
                <div className="text-3xl md:text-4xl font-display font-bold text-primary">{stat.num}</div>
                <div className="text-xs md:text-sm text-section-dark-foreground/50 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
