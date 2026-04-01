import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, School } from "lucide-react";

const timelineData = [
  {
    year: "2022 – 2026",
    title: "BE in Computer Science and Engineering",
    place: "Francis Xavier Engineering College, Vannarpettai",
    icon: GraduationCap,
  },
  {
    year: "2020 – 2022",
    title: "Higher Secondary Education",
    place: "Rose Mary Matriculation Higher Secondary School",
    icon: School,
  },
];

const About = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding" ref={ref}>
      <div className="container max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="text-accent font-mono text-sm tracking-widest uppercase mb-3">About Me</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            Bridging <span className="gradient-text">Engineering & Creativity</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl mb-16">
            I'm a tech enthusiast specializing in Front-End Development, AI, and Machine Learning. My passion lies in bridging engineering and creative media — building AI-integrated applications that are both intelligent and beautifully crafted. I thrive at the intersection of logic and design.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border" />

          {timelineData.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.2, duration: 0.6 }}
              className={`relative flex items-start gap-6 mb-12 ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              } flex-row`}
            >
              {/* Dot */}
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-accent border-2 border-background z-10" />

              {/* Content */}
              <div className={`ml-12 md:ml-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"}`}>
                <div className="glass-card p-6">
                  <div className={`flex items-center gap-3 mb-2 ${i % 2 === 0 ? "md:justify-end" : ""}`}>
                    <item.icon size={18} className="text-accent" />
                    <span className="text-accent font-mono text-sm">{item.year}</span>
                  </div>
                  <h3 className="text-foreground font-semibold text-lg mb-1">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.place}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
