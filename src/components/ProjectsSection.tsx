import { motion } from "framer-motion";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";

const projects = [
  { image: project1, title: "Modern Office Space", category: "Commercial", location: "Hinjewadi, Pune" },
  { image: project2, title: "Luxury Bedroom Suite", category: "Residential", location: "Koregaon Park, Pune" },
  { image: project3, title: "Contemporary Kitchen", category: "Interior Design", location: "Baner, Pune" },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 bg-section-dark">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium text-sm tracking-widest uppercase">Portfolio</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4 text-section-dark-foreground">Featured Projects</h2>
          <p className="text-section-dark-foreground/60 max-w-2xl mx-auto">
            A glimpse into our finest work across Pune and Maharashtra.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="group relative rounded-lg overflow-hidden aspect-[4/5] cursor-pointer"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="text-primary text-xs font-medium tracking-widest uppercase">{project.category}</span>
                <h3 className="text-xl font-display font-semibold text-section-dark-foreground mt-1">{project.title}</h3>
                <p className="text-section-dark-foreground/60 text-sm mt-1">{project.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
