import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Monitor, Brain, Database, Image, Film, Handshake } from "lucide-react";

const services = [
  {
    icon: Monitor,
    title: "Front-End Web Development",
    desc: "Responsive, user-friendly interfaces with modern frameworks and clean code.",
  },
  {
    icon: Brain,
    title: "AI-Integrated Solutions",
    desc: "Smart applications powered by ML models for intelligent user experiences.",
  },
  {
    icon: Database,
    title: "Database Management",
    desc: "Efficient SQL-based systems for robust data handling and management.",
  },
  {
    icon: Image,
    title: "Photo Editing & Restoration",
    desc: "Professional photo restoration and enhancement using Adobe Photoshop.",
  },
  {
    icon: Film,
    title: "Video Editing & Production",
    desc: "High-quality video production using DaVinci Resolve and CapCut.",
  },
  {
    icon: Handshake,
    title: "Technical Consulting",
    desc: "Problem solving guidance and project collaboration for technical challenges.",
  },
];

const Services = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="section-padding" ref={ref}>
      <div className="container max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-accent font-mono text-sm tracking-widest uppercase mb-3">Services</p>
          <h2 className="text-3xl md:text-4xl font-bold">
            What I <span className="gradient-text">Offer</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="glass-card-hover p-8 group"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
                <s.icon size={22} className="text-accent" />
              </div>
              <h3 className="text-foreground font-semibold text-lg mb-3">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
