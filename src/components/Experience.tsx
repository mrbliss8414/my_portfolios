import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase } from "lucide-react";

const Experience = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="section-padding" ref={ref}>
      <div className="container max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-accent font-mono text-sm tracking-widest uppercase mb-3">Experience</p>
          <h2 className="text-3xl md:text-4xl font-bold">
            Professional <span className="gradient-text">Journey</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="relative pl-8 border-l-2 border-accent/30"
        >
          <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-accent" />

          <div className="glass-card p-8 max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <Briefcase size={20} className="text-accent" />
              <span className="text-accent font-mono text-sm">1 Month · Remote</span>
            </div>
            <h3 className="text-foreground font-bold text-xl mb-1">AI & Machine Learning Intern</h3>
            <p className="text-accent/80 font-medium mb-4">YBI Foundation</p>
            <p className="text-muted-foreground leading-relaxed">
              Gained hands-on experience in AI/ML problem solving, working on real-world datasets and building predictive models. This internship laid the foundation for advanced AI projects including the Emotion Recognition System.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
