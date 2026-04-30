import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const CodeEditor = () => {
  const [text, setText] = useState('');
  const fullText = `const developer = {
  name: 'Shahzad Ahamad',
  title: 'Self-taught Full Stack Developer',
  stack: ['MongoDB', 'Express', 'React', 'Node.js'],
  passion: 'Building scalable microservices',
  isAvailableForWork: true,
  
  greet: function() {
    return "Hi there! I love building things for the web.";
  }
};

developer.greet();`;

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) {
        clearInterval(interval);
      }
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-2xl mx-auto mt-12 bg-white dark:bg-[#1e1e1e] rounded-xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800">
      <div className="flex items-center px-4 py-3 bg-slate-100 dark:bg-[#2d2d2d] border-b border-slate-200 dark:border-slate-700">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <div className="mx-auto text-xs text-slate-500 dark:text-slate-400 font-fira flex items-center gap-2">
          <Code2 className="w-3 h-3" /> developer.ts
        </div>
      </div>
      <div className="p-6 text-sm md:text-base font-fira overflow-x-auto text-slate-700 dark:text-slate-300">
        <pre className="m-0">
          <code className="text-accent">{text}</code>
          <span className="inline-block w-2 h-5 bg-accent animate-pulse ml-1 align-middle"></span>
        </pre>
      </div>
    </div>
  );
};

export default function Home() {
  return (
    <section className="min-h-[calc(100vh-80px)] flex items-center justify-center px-6">
      <div className="max-w-4xl mx-auto w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className="absolute inset-0 bg-accent rounded-full blur-xl opacity-20 animate-pulse"></div>
              <img
                src="https://github.com/shahzadahamad.png"
                alt="Shahzad Ahamad P"
                className="relative w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-slate-200 dark:border-slate-800 object-cover shadow-2xl"
              />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900 dark:text-white mb-6">
            Hi, I'm <span className="text-accent">Shahzad Ahamad</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto">
            A self-taught Full Stack Developer specializing in the MERN stack and clean architectures.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-slate-950 font-semibold rounded-lg hover:bg-accent/90 transition-colors"
            >
              View My Work <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-200 text-slate-900 dark:bg-slate-800 dark:text-white font-semibold rounded-lg hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors"
            >
              Contact Me
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <CodeEditor />
        </motion.div>
      </div>
    </section>
  );
}
