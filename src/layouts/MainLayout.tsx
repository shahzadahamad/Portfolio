import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col font-inter">
      <Navbar />
      <main className="flex-grow pt-20">
        <Outlet />
      </main>
      <footer className="py-6 text-center text-slate-500 text-sm border-t border-slate-200/50 dark:border-slate-800/50">
        <p>&copy; {new Date().getFullYear()} Shahzad Ahamad P. All rights reserved.</p>
      </footer>
    </div>
  );
}
