import { motion } from 'framer-motion';
import { Terminal, Database, Layout, Server, Code } from 'lucide-react';

export default function About() {
  const skills = [
    { name: 'HTML5', icon: Layout },
    { name: 'CSS3', icon: Layout },
    { name: 'JavaScript', icon: Code },
    { name: 'TypeScript', icon: Code },
    { name: 'React', icon: Layout },
    { name: 'Redux', icon: Code },
    { name: 'Tailwind CSS', icon: Layout },
    { name: 'Bootstrap', icon: Layout },
    { name: 'Node.js', icon: Terminal },
    { name: 'Express', icon: Server },
    { name: 'MongoDB', icon: Database },
    { name: 'PostgreSQL', icon: Database },
    { name: 'EJS', icon: Code },
    { name: 'Python', icon: Terminal },
    { name: 'Firebase', icon: Database },
    { name: 'WebRTC', icon: Server },
    { name: 'Socket.IO', icon: Server },
    { name: 'Docker', icon: Server },
    { name: 'Git', icon: Code },
    { name: 'Figma', icon: Layout },
    { name: 'JWT', icon: Code },
    { name: 'Postman', icon: Server },
    { name: 'Vercel', icon: Server },
  ];

  const features = [
    "Microservices Architecture",
    "MVC Architecture",
    "Clean Architecture",
    "Repository Pattern",
    "Real-time Communication",
    "Problem Solving",
    "Data Structures & Algorithms"
  ];

  return (
    <section className="py-12 px-6 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-slate-900 dark:text-white">About <span className="text-accent">Me</span></h2>
        
        <div className="bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 mb-12 shadow-xl">
          <p className="text-slate-700 dark:text-slate-300 text-lg leading-relaxed mb-6">
            I'm a self-taught MERN stack developer with a strong passion for software development and problem-solving. I focus on building robust, scalable applications using modern web technologies and architectural patterns.
          </p>
          <p className="text-slate-700 dark:text-slate-300 text-lg leading-relaxed">
            My journey into programming has been entirely self-directed. I've explored various architectures, from MVC to microservices, and I am continuously expanding my knowledge—currently diving into Python.
          </p>
        </div>

        <div className="mb-12">
          <h3 className="text-2xl font-semibold mb-6 text-slate-900 dark:text-white flex items-center gap-2">
            <Terminal className="text-accent" /> Tech Stack & Tools
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3 bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700/50 rounded-xl p-4 transition-colors group"
                >
                  <Icon className="w-5 h-5 text-accent group-hover:scale-110 transition-transform" />
                  <span className="text-slate-900 dark:text-slate-200 font-medium">{skill.name}</span>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-semibold mb-6 text-slate-900 dark:text-white flex items-center gap-2">
            <Server className="text-accent" /> Areas of Expertise
          </h3>
          <div className="flex flex-wrap gap-3">
            {features.map((feature, i) => (
              <span
                key={i}
                className="px-4 py-2 bg-accent/10 text-accent border border-accent/20 rounded-full text-sm font-medium"
              >
                {feature}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
