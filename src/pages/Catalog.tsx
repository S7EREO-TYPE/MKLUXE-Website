import { Link } from 'react-router-dom';
import { CATALOG_PRODUCTS } from '../constants';
import { Filter } from 'lucide-react';

export default function Catalog() {
  return (
    <div className="bg-surface min-h-screen">
      <header className="py-32 px-12 md:px-24 max-w-[1600px] mx-auto text-center border-b border-outline-variant">
        <span className="text-xs uppercase tracking-[0.4em] text-secondary mb-6 block">Our Collection</span>
        <h1 className="text-4xl md:text-7xl font-headline font-light text-primary mb-8">The Collection</h1>
        <p className="text-on-surface-variant font-body text-base max-w-xl mx-auto leading-relaxed">
          A meticulously curated selection of high-performance formulations designed to elevate your daily ritual.
        </p>
      </header>

      {/* Filter Bar */}
      <div className="sticky top-[100px] z-40 bg-surface/95 backdrop-blur-sm border-b border-outline-variant">
        <div className="max-w-[1600px] mx-auto px-12 md:px-24 h-16 flex items-center justify-between">
          <div className="flex gap-12 items-center h-full">
            <button className="flex items-center gap-3 text-xs uppercase tracking-widest font-label font-bold text-primary">
              <Filter size={12} /> Filter
            </button>
            <div className="hidden lg:flex gap-10 h-full items-center">
              {['All', 'Hair Oil', 'Serum', 'Treatments', 'Sets'].map((cat) => (
                <button key={cat} className="text-xs uppercase tracking-[0.2em] font-label text-on-surface-variant hover:text-primary transition-colors h-full px-2">
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <button className="text-xs uppercase tracking-widest font-label font-bold text-primary">
            Sort By
          </button>
        </div>
      </div>

      <section className="py-24 px-12 md:px-24 max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-32">
          {CATALOG_PRODUCTS.map((product) => (
            <div key={product.id} className="group flex flex-col border-t border-outline-variant pt-10">
              <Link to={`/product/${product.id}`} className="block aspect-[4/5] overflow-hidden mb-10 relative bg-surface-container-low">
                <img 
                  className="w-full h-full object-cover grayscale-[10%] group-hover:grayscale-0 transition-transform duration-1000 group-hover:scale-105" 
                  alt={product.name} 
                  src={product.image} 
                />
              </Link>
              <div className="space-y-6">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <span className="text-xs uppercase tracking-[0.2em] text-secondary font-bold">
                      {product.category}
                    </span>
                    <h3 className="text-2xl font-headline font-light text-primary">
                      <Link to={`/product/${product.id}`} className="hover:opacity-70 transition-opacity">
                        {product.name}
                      </Link>
                    </h3>
                  </div>
                  <span className="text-sm font-label text-primary">
                    R {product.price.toFixed(2)}
                  </span>
                </div>
                <Link 
                  to={`/product/${product.id}`}
                  className="w-full py-5 border border-primary text-xs uppercase tracking-[0.3em] font-label hover:bg-primary hover:text-white transition-all duration-300 text-center block"
                >
                  View Ritual
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
