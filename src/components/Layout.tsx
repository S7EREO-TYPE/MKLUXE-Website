import Navbar from './Navbar';
import Footer from './Footer';
import { motion } from 'motion/react';
import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';

export default function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <motion.main 
        key={pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="flex-grow pt-[100px]"
      >
        {children}
      </motion.main>
      <Footer />
    </div>
  );
}
