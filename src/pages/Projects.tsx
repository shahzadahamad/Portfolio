import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/-svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.18-.35 6.5-1.5 6.5-7a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 5.5 3.3 6.6 6.5 7a4.8 4.8 0 0 0-1 3.02V22"></path>
    <path d="M9 20c-5 1.5-5-2.5-7-3"></path>
  </svg>
);

export default function Projects() {
  const projects = [
    {
      title: "Instant",
      description: "A MERN stack social media platform built with Clean Architecture.",
      stack: ["TypeScript", "MongoDB", "Express", "React", "Node.js"],
      github: "https://github.com/shahzadahamad/Instant",
      stars: 16
    },
    {
      title: "Cara",
      description: "An e-commerce project built with Node.js, Express, MongoDB, and EJS, following the MVC architecture.",
      stack: ["Node.js", "Express", "MongoDB", "EJS"],
      github: "https://github.com/shahzadahamad/Cara",
      stars: 3
    },
    {
      title: "Data Structures & Algorithms",
      description: "A collection of data structure and algorithm problems I've solved, enhancing problem-solving skills.",
      stack: ["JavaScript"],
      github: "https://github.com/shahzadahamad/Data-structures-algorithms",
      stars: 1
    },
    {
      title: "React Chat App",
      description: "Real-time chat app built with React and Firebase — includes Firestore authentication, database, and storage.",
      stack: ["React", "Firebase", "Tailwind CSS"],
      github: "https://github.com/shahzadahamad/react-chatapp",
      stars: 0
    },
    {
      title: "Mini Microservice eCommerce",
      description: "A mini eCommerce backend built with Node.js, Express, MongoDB, and RabbitMQ — structured as microservices.",
      stack: ["Node.js", "Express", "Microservices", "RabbitMQ"],
      github: "https://github.com/shahzadahamad/Mini-microservice-ecommerce",
      stars: 1
    },
    {
      title: "Survey App",
      description: "A survey form submission app built with the repository pattern and SOLID principles.",
      stack: ["React", "Node.js", "MongoDB", "TypeScript", "Repository Pattern"],
      github: "https://github.com/shahzadahamad/survey-app",
      stars: 1
    },
    {
      title: "React Netflix Clone",
      description: "A Netflix clone built with React and TMDb API — browse and view movie details.",
      stack: ["React", "TMDb API", "HTML", "CSS"],
      github: "https://github.com/shahzadahamad/React-Netflix-Clone",
      stars: 0
    },
    {
      title: "MERN User Management",
      description: "Mern user management system using tailwind css",
      stack: ["Node.js", "Express", "MongoDB", "React", "Tailwind CSS", "Firebase"],
      github: "https://github.com/shahzadahamad/mern-user-managment-system",
      stars: 0
    },
    {
      title: "Pappergrid",
      description: "A responsive clone of the Paper Grid website built using HTML, CSS, Bootstrap, and media queries.",
      stack: ["HTML", "CSS", "Bootstrap", "Media Queries"],
      github: "https://github.com/shahzadahamad/Pappergrid",
      stars: 0
    }
  ];

  return (
    <section className="py-12 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900 dark:text-white">Featured <span className="text-accent">Projects</span></h2>
        <p className="text-slate-600 dark:text-slate-400 mb-12 max-w-2xl text-lg">
          Here are some of the projects I've built. Each project represents a milestone in my self-taught journey.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 + 0.2 }}
              className="group bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900/80 transition-all duration-300 flex flex-col h-full"
            >
              <div className="p-6 flex-grow flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                  >
                    <GithubIcon />
                  </a>
                </div>
                
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 flex-grow">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.stack.map(tech => (
                    <span
                      key={tech}
                      className="text-xs font-medium px-2.5 py-1 bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="px-6 py-4 border-t border-slate-200/50 dark:border-slate-800/50 bg-slate-50/50 dark:bg-slate-900/20 flex justify-between items-center">
                <span className="text-sm text-slate-500 flex items-center gap-1">
                  ★ {project.stars}
                </span>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-accent hover:text-slate-900 dark:hover:text-white transition-colors flex items-center gap-1"
                >
                  View Source <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
