import { motion } from 'framer-motion';
import { Mail, MapPin } from 'lucide-react';

const GithubIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.18-.35 6.5-1.5 6.5-7a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 5.5 3.3 6.6 6.5 7a4.8 4.8 0 0 0-1 3.02V22" /><path d="M9 20c-5 1.5-5-2.5-7-3" /></svg>;
const LinkedinIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>;
const TwitterIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" /></svg>;

export default function Contact() {
  return (
    <section className="py-12 px-6 max-w-3xl mx-auto flex flex-col items-center justify-center min-h-[60vh]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900 dark:text-white">Get In <span className="text-accent">Touch</span></h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
            Have a question or want to work together? Feel free to reach out. I'm currently open to new opportunities.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 md:p-12 text-center shadow-xl">
          <div className="flex flex-col items-center space-y-8">
            <div className="flex flex-col sm:flex-row items-center gap-8 justify-center">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-full text-accent shadow-lg">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Email</p>
                  <a href="mailto:shahzadahamadp@gmail.com" className="text-slate-900 dark:text-slate-200 font-medium hover:text-accent transition-colors text-lg">
                    shahzadahamadp@gmail.com
                  </a>
                </div>
              </div>
              
              <div className="hidden sm:block w-px h-12 bg-slate-200 dark:bg-slate-800"></div>

              <div className="flex items-center gap-4">
                <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-full text-accent shadow-lg">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Location</p>
                  <p className="text-slate-900 dark:text-slate-200 font-medium text-lg">Bangalore, India</p>
                </div>
              </div>
            </div>

            <div className="w-full pt-8 border-t border-slate-200 dark:border-slate-800/80">
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 uppercase tracking-wider font-semibold">Connect on social</p>
              <div className="flex justify-center gap-6">
                <a href="https://github.com/shahzadahamad" target="_blank" rel="noopener noreferrer" className="p-4 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-700 dark:text-slate-300 hover:text-accent hover:bg-slate-200 dark:hover:bg-slate-800/80 hover:scale-110 hover:shadow-lg hover:shadow-accent/20 transition-all duration-300">
                  <GithubIcon />
                </a>
                <a href="https://www.linkedin.com/in/shahzad-ahamad-p" target="_blank" rel="noopener noreferrer" className="p-4 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-700 dark:text-slate-300 hover:text-accent hover:bg-slate-200 dark:hover:bg-slate-800/80 hover:scale-110 hover:shadow-lg hover:shadow-accent/20 transition-all duration-300">
                  <LinkedinIcon />
                </a>
                <a href="https://x.com/ShahzadAhamadP_" target="_blank" rel="noopener noreferrer" className="p-4 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-700 dark:text-slate-300 hover:text-accent hover:bg-slate-200 dark:hover:bg-slate-800/80 hover:scale-110 hover:shadow-lg hover:shadow-accent/20 transition-all duration-300">
                  <TwitterIcon />
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
