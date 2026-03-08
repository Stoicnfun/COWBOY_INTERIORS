import { motion } from "framer-motion";
import { Home, Building2, PaintBucket, Ruler, Sofa, HardHat } from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Residential Design",
    description: "Custom home designs that blend aesthetics with functionality for your dream living space.",
  },
  {
    icon: Building2,
    title: "Commercial Architecture",
    description: "Modern office and retail spaces designed to boost productivity and impress clients.",
  },
  {
    icon: Sofa,
    title: "Interior Design",
    description: "Curated interiors with premium materials, bespoke furniture, and thoughtful layouts.",
  },
  {
    icon: PaintBucket,
    title: "Renovation & Remodeling",
    description: "Transform existing spaces with fresh designs while respecting structural integrity.",
  },
  {
    icon: Ruler,
    title: "Space Planning",
    description: "Optimize every square foot with intelligent layouts and smart storage solutions.",
  },
  {
    icon: HardHat,
    title: "Project Management",
    description: "End-to-end execution from concept to completion with strict quality control.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium text-sm tracking-widest uppercase">What We Do</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">Our Services</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From concept to completion, we deliver comprehensive architecture and interior design solutions tailored to your vision.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group p-8 rounded-lg border border-border bg-card hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-display font-semibold mb-3">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
