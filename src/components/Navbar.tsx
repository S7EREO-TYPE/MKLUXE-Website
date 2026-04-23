import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 glass-nav">
      <div className="flex justify-between items-center px-12 py-8 max-w-[1600px] mx-auto h-[100px]">
        <div className="flex gap-10 items-center">
          <Link 
            to="/catalog" 
            className="text-on-surface-variant hover:text-primary font-label text-xs uppercase tracking-[0.2em] transition-colors duration-300"
          >
            Collection
          </Link>
          <Link 
            to="/about" 
            className="text-on-surface-variant hover:text-primary font-label text-xs uppercase tracking-[0.2em] transition-colors duration-300"
          >
            About
          </Link>
          <Link 
            to="/quiz" 
            className="text-on-surface-variant hover:text-primary font-label text-xs uppercase tracking-[0.2em] transition-colors duration-300"
          >
            Diagnostic
          </Link>
        </div>

        <Link to="/" className="text-2xl font-headline font-light tracking-[0.3em] text-primary uppercase text-center absolute left-1/2 -translate-x-1/2">
          MKLUXE
        </Link>

        <div className="flex items-center gap-10">
          <Link 
            to="/journal" 
            className="text-on-surface-variant hover:text-primary font-label text-xs uppercase tracking-[0.2em] transition-colors duration-300"
          >
            Journal
          </Link>
          <Link 
            to="/contact" 
            className="text-on-surface-variant hover:text-primary font-label text-xs uppercase tracking-[0.2em] transition-colors duration-300"
          >
            Contact
          </Link>
          <button className="text-on-surface-variant hover:text-primary font-label text-xs uppercase tracking-[0.2em] transition-colors duration-300 flex items-center gap-2">
            Cart (2)
          </button>
        </div>
      </div>
    </nav>
  );
}
