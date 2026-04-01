import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Eye, Brain, Wallet, Camera } from "lucide-react";

const projects = [
  {
    icon: Eye,
    title: "Emotion Recognition System",
    desc: "Multimodal AI system combining Computer Vision (facial expressions) and Audio Signal Processing (speech analysis) for high-accuracy emotion detection.",
    tags: ["Python", "Computer Vision", "Audio Processing", "AI/ML"],
    github: "https://github.com/mrbliss8414",
  },
  {
    icon: Wallet,
    title: "AI Expense Tracker",
    desc: "AI-powered financial management tool with smart expense categorization and budget tracking. Published in IJSRED Journal.",
    tags: ["AI/ML", "Python", "Data Analysis", "Published Research"],
    github: "https://github.com/mrbliss8414",
  },
  {
    icon: Camera,
    title: "Creative Portfolio Work",
    desc: "Professional photo restoration projects and video editing outputs using industry-standard creative tools.",
    tags: ["Photoshop", "DaVinci Resolve", "CapCut", "Creative Design"],
  },
];

const Projects = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="section-padding bg-secondary/30" ref={ref}>
      <div className="container max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-accent font-mono text-sm tracking-widest uppercase mb-3">Projects</p>
          <h2 className="text-3xl md:text-4xl font-bold">
            Featured <span className="gradient-text">Work</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.15 }}
              className="glass-card-hover p-8 flex flex-col"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5">
                <p.icon size={22} className="text-accent" />
              </div>
              <h3 className="text-foreground font-semibold text-xl mb-3">{p.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1">{p.desc}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono px-3 py-1 rounded-full bg-accent/10 text-accent"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {p.github && (
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors"
                >
                  <Github size={16} /> View on GitHub
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
