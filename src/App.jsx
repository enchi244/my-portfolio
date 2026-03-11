import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Phone, MapPin, Code2, Database, Layout, Smartphone } from 'lucide-react';

const personalInfo = {
  name: "Antonio Miguel Apostol",
  role: "Software & IoT Developer",
  objective: "To secure a dynamic role in information technology where I can leverage my technical expertise and problem-solving abilities to drive success for an innovative organization.",
  email: "antonioiggy13@gmail.com",
  phone: "(+63) 915-800-1195",
  location: "Zamboanga City, Philippines",
  linkedin: "https://www.linkedin.com/in/antonio-miguel-apostol-2356833b0/",
};

const skills = [
  { category: "Programming", icon: <Code2 className="w-6 h-6 text-elden-ring-gold" />, items: ["JavaScript", "PHP", "C++", "React"] },
  { category: "Web Development", icon: <Layout className="w-6 h-6 text-elden-ring-gold" />, items: ["HTML5", "CSS3", "Tailwind CSS", "Django"] },
  { category: "Mobile & IoT", icon: <Smartphone className="w-6 h-6 text-elden-ring-gold" />, items: ["React Native", "Android Studio", "Arduino / ESP32 Core"] },
  { category: "Databases & Tools", icon: <Database className="w-6 h-6 text-elden-ring-gold" />, items: ["MySQL", "Firebase", "Git/GitHub", "Linux CLI", "Figma"] },
];

const projects = [
  {
    title: "PAW FEEDS",
    subtitle: "IoT-Based Automated Dog Food Dispenser",
    description: "An intelligent IoT solution designed to automate and monitor pet feeding using live camera. The system utilizes load cells for precise food weighing and RFID for pet identification, syncing data to a realtime dashboard for remote monitoring and scheduling.",
    tech: ["C++", "ESP32", "React", "Firebase", "Tailwind CSS"],
    github: "https://github.com/enchi244/pawfeeds-app.git",
    role: "Programmer / IoT Developer",
    image: "/pawfeeds.jpg" 
  },
  {
    title: "WorkSphere",
    subtitle: "Workforce Optimization and Safety Compliance System",
    description: "A comprehensive web-based platform designed to manage workforce optimization and ensure strict safety compliance within operational environments.",
    tech: ["React", "Tailwind", "Firebase", "Hostinger"],
    github: "https://github.com/enchi244/worksphere.git",
    role: "Project Manager / Developer",
    image: "/worksphere.jpg" 
  }
];

// --- ANIMATION VARIANTS ---
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

// --- COMPONENTS ---

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-300 font-sans selection:bg-elden-ring-gold selection:text-black">
      
      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
        {/* Subtle background glow effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-elden-ring-gold/5 rounded-full blur-[120px] pointer-events-none"></div>
        
        <motion.div 
          className="relative z-10 text-center max-w-3xl mx-auto"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.p variants={fadeUp} className="text-elden-ring-gold tracking-[0.3em] text-sm uppercase mb-4 font-semibold">
            {personalInfo.role}
          </motion.p>
          <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-serif text-white mb-6 uppercase tracking-wider">
            {personalInfo.name}
          </motion.h1>
          <motion.p variants={fadeUp} className="text-lg md:text-xl text-gray-400 leading-relaxed mb-10 font-light">
            {personalInfo.objective}
          </motion.p>
          <motion.div variants={fadeUp} className="flex gap-6 justify-center">
            <a href="#projects" className="border border-elden-ring-gold text-elden-ring-gold px-8 py-3 uppercase tracking-widest text-sm hover:bg-elden-ring-gold hover:text-black transition-colors duration-300">
              View Work
            </a>
            <a href="#contact" className="border border-white/20 text-white px-8 py-3 uppercase tracking-widest text-sm hover:border-white transition-colors duration-300">
              Contact Me
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="py-24 px-6 bg-black">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
            className="text-3xl md:text-4xl font-serif text-white mb-16 text-center uppercase tracking-widest"
          >
            Arsenal & <span className="text-elden-ring-gold">Abilities</span>
          </motion.h2>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
          >
            {skills.map((skill, index) => (
              <motion.div key={index} variants={fadeUp} className="border border-white/10 bg-[#121212] p-8 hover:border-elden-ring-gold/50 transition-colors duration-300">
                <div className="mb-4">{skill.icon}</div>
                <h3 className="text-white font-serif text-xl mb-4">{skill.category}</h3>
                <ul className="space-y-2">
                  {skill.items.map((item, i) => (
                    <li key={i} className="text-gray-400 text-sm flex items-center gap-2">
                      <span className="w-1 h-1 bg-elden-ring-gold rounded-full"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-24 px-6 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
            className="text-3xl md:text-4xl font-serif text-white mb-16 text-center uppercase tracking-widest"
          >
            Forged <span className="text-elden-ring-gold">Works</span>
          </motion.h2>

          <div className="space-y-24">
            {projects.map((project, index) => (
              <motion.div 
                key={index}
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
              >
                {/* Project Image */}
                <div className="lg:col-span-7 aspect-video bg-[#121212] border border-white/10 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-tr from-elden-ring-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none"></div>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 transform group-hover:scale-105"
                    onError={(e) => {
                      e.target.onerror = null; 
                      e.target.src = "https://via.placeholder.com/800x450/121212/C0933A?text=Image+Missing";
                    }}
                  />
                </div>
                
                {/* Project Details */}
                <div className="lg:col-span-5 space-y-6">
                  <div>
                    <p className="text-elden-ring-gold text-sm tracking-widest uppercase mb-2">{project.role}</p>
                    <h3 className="text-3xl font-serif text-white mb-2">{project.title}</h3>
                    <p className="text-gray-300 italic text-sm">{project.subtitle}</p>
                  </div>
                  
                  <p className="text-gray-400 leading-relaxed text-sm">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="text-xs border border-white/20 px-3 py-1 text-gray-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="pt-4 flex gap-4">
                    <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-white hover:text-elden-ring-gold transition-colors">
                      <Github className="w-4 h-4" /> Source Code
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 px-6 bg-black border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
            className="text-3xl md:text-4xl font-serif text-white mb-8 uppercase tracking-widest"
          >
            Send a <span className="text-elden-ring-gold">Message</span>
          </motion.h2>
          
          <motion.p 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
            className="text-gray-400 mb-12 max-w-2xl mx-auto"
          >
            My inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </motion.p>

          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
            className="flex flex-col md:flex-row justify-center gap-8 mb-16"
          >
            <motion.a variants={fadeUp} href={`mailto:${personalInfo.email}`} className="flex items-center justify-center gap-3 p-4 border border-white/10 hover:border-elden-ring-gold/50 hover:bg-[#121212] transition-all">
              <Mail className="w-5 h-5 text-elden-ring-gold" />
              <span className="text-sm">{personalInfo.email}</span>
            </motion.a>
            <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 p-4 border border-white/10">
              <Phone className="w-5 h-5 text-elden-ring-gold" />
              <span className="text-sm">{personalInfo.phone}</span>
            </motion.div>
            <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 p-4 border border-white/10">
              <MapPin className="w-5 h-5 text-elden-ring-gold" />
              <span className="text-sm">{personalInfo.location}</span>
            </motion.div>
          </motion.div>

          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
            className="flex justify-center gap-6"
          >
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white hover:scale-110 transition-all">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="https://github.com/enchi244" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white hover:scale-110 transition-all">
              <Github className="w-6 h-6" />
            </a>
          </motion.div>
          
          <motion.div 
             initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
             className="mt-20 text-xs text-gray-600"
          >
            <p>© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
          </motion.div>
        </div>
      </section>

    </div>
  );
}