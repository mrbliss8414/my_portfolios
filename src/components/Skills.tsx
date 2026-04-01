import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Code, Brain, Database, Palette, Film, Lightbulb, Users, Cpu, Monitor,
} from "lucide-react";

const skillCategories = [
  {
    title: "Technical Skills",
    icon: Code,
    skills: [
      { name: "HTML, CSS, JavaScript", level: 85 },
      { name: "C Programming", level: 65 },
      { name: "SQL & Database Mgmt", level: 70 },
      { name: "Front-End Development", level: 80 },
    ],
  },
  {
    title: "AI & Machine Learning",
    icon: Brain,
    skills: [
      { name: "AI & ML Fundamentals", level: 75 },
      { name: "Emotion Recognition", level: 70 },
      { name: "AI Applications", level: 72 },
      { name: "Computer Vision", level: 65 },
    ],
  },
  {
    title: "Creative Tools",
    icon: Palette,
    skills: [
      { name: "Adobe Photoshop", level: 80 },
      { name: "CapCut", level: 85 },
      { name: "DaVinci Resolve Studio", level: 78 },
    ],
  },
  {
    title: "Soft Skills",
    icon: Users,
    skills: [
      { name: "Analytical Thinking", level: 90 },
      { name: "Problem Solving", level: 88 },
      { name: "Team Collaboration", level: 85 },
    ],
  },
];

const Skills = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="section-padding bg-secondary/30" ref={ref}>
      <div className="container max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-accent font-mono text-sm tracking-widest uppercase mb-3">Skills</p>
          <h2 className="text-3xl md:text-4xl font-bold">
            What I <span className="gradient-text">Bring</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + ci * 0.15 }}
              className="glass-card p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <cat.icon size={20} className="text-accent" />
                </div>
                <h3 className="text-foreground font-semibold text-lg">{cat.title}</h3>
              </div>

              <div className="space-y-5">
                {cat.skills.map((skill, si) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-secondary-foreground">{skill.name}</span>
                      <span className="text-muted-foreground font-mono">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{ delay: 0.5 + ci * 0.15 + si * 0.1, duration: 0.8, ease: "easeOut" }}
                        className="h-full rounded-full bg-accent"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
