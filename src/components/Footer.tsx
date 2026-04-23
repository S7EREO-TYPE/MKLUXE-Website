import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-surface pt-32 pb-16 border-t border-outline-variant">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-16 px-12 md:px-24 max-w-[1600px] mx-auto">
        <div className="md:col-span-1">
          <h2 className="text-2xl font-headline font-light tracking-[0.3em] mb-10 text-primary">MKLUXE</h2>
          <p className="text-on-surface-variant font-body text-xs leading-relaxed max-w-[200px]">
            Elevating daily rituals into profound moments of modern luxury.
          </p>
        </div>
        
        <div className="flex flex-col gap-5">
          <h4 className="text-primary font-label uppercase text-xs tracking-[0.2em] font-bold mb-4">Collection</h4>
          <Link to="/catalog" className="text-on-surface-variant hover:text-primary transition-colors text-xs font-body">All Products</Link>
          <Link to="/about" className="text-on-surface-variant hover:text-primary transition-colors text-xs font-body">Our Story</Link>
          <Link to="/quiz" className="text-on-surface-variant hover:text-primary transition-colors text-xs font-body">Diagnostic</Link>
        </div>

        <div className="flex flex-col gap-5">
          <h4 className="text-primary font-label uppercase text-xs tracking-[0.2em] font-bold mb-4">Company</h4>
          <Link to="/about" className="text-on-surface-variant hover:text-primary transition-colors text-xs font-body">Aesthetic Standards</Link>
          <Link to="/journal" className="text-on-surface-variant hover:text-primary transition-colors text-xs font-body">Journal</Link>
          <Link to="/contact" className="text-on-surface-variant hover:text-primary transition-colors text-xs font-body">Contact</Link>
        </div>

        <div className="flex flex-col gap-5">
          <h4 className="text-primary font-label uppercase text-xs tracking-[0.2em] font-bold mb-4">Newsletter</h4>
          <div className="flex border-b border-primary pb-2 max-w-[240px]">
            <input type="email" placeholder="Email Address" className="bg-transparent border-none text-xs w-full focus:ring-0 placeholder:text-outline-variant" />
            <button className="text-xs uppercase font-bold tracking-widest text-primary">Join</button>
          </div>
        </div>
      </div>

      <div className="mt-32 pt-10 border-t border-outline-variant px-12 md:px-24 max-w-[1600px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <p className="text-outline-variant text-xs uppercase tracking-[0.3em]">
          © 2024 MKLUXE — All Rights Reserved.
        </p>
        <div className="flex gap-10">
          <a href="#" target="_blank" rel="noopener noreferrer" className="text-xs uppercase tracking-[0.2em] text-outline-variant hover:text-primary transition-colors">Instagram</a>
          <a href="#" target="_blank" rel="noopener noreferrer" className="text-xs uppercase tracking-[0.2em] text-outline-variant hover:text-primary transition-colors">Pinterest</a>
        </div>
      </div>
    </footer>
  );
}
