import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Patil",
    role: "Homeowner, Kothrud",
    text: "Cow Boy Architect transformed our 3BHK into a stunning modern home. Their attention to detail and use of space is exceptional. Highly recommend!",
  },
  {
    name: "Priya Sharma",
    role: "Business Owner, Viman Nagar",
    text: "They designed our restaurant interior and it has become the talk of the town. Creative, professional, and delivered on time and budget.",
  },
  {
    name: "Amit Deshmukh",
    role: "IT Professional, Baner",
    text: "From planning to execution, the team was incredible. Our villa looks like it came out of a design magazine. Worth every rupee!",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium text-sm tracking-widest uppercase">Testimonials</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">What Our Clients Say</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-card border border-border rounded-lg p-8 relative"
            >
              <Quote className="w-8 h-8 text-primary/20 absolute top-6 right-6" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">"{t.text}"</p>
              <div>
                <div className="font-display font-semibold text-sm">{t.name}</div>
                <div className="text-muted-foreground text-xs">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
