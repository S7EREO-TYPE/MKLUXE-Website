import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../constants';

export default function Home() {
  return (
    <div className="bg-surface min-h-screen">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row min-h-[calc(100vh-100px)] border-b border-outline-variant">
        <div className="flex-1 p-12 md:p-24 flex flex-col justify-center">
          <div className="text-xs uppercase tracking-[0.2em] text-secondary mb-8 block">
            The Essentials Collection
          </div>
          <h1 className="text-editorial-lg md:text-7xl font-headline font-light text-primary leading-[1.1] mb-10 max-w-xl">
            Elevated beauty <br /> for the modern <br /> standard.
          </h1>
          <p className="text-on-surface-variant font-body text-base leading-relaxed max-w-sm mb-12">
            A curated selection of luxury skincare and cosmetics designed to harmonize with your natural radiance.
          </p>
          <div className="mb-20">
            <Link 
              to="/catalog" 
              className="inline-block border border-primary px-12 py-5 text-xs uppercase tracking-[0.2em] font-label hover:bg-primary hover:text-white transition-all duration-300"
            >
              Discover the Line
            </Link>
          </div>
          
          <div className="flex gap-16 pt-12 border-t border-outline-variant mt-auto">
            <div className="flex flex-col">
              <span className="text-xl font-headline text-primary">100%</span>
              <span className="text-xs uppercase tracking-widest text-secondary mt-1">Vegan</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-headline text-primary">48H</span>
              <span className="text-xs uppercase tracking-widest text-secondary mt-1">Hydration</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-headline text-primary">Clean</span>
              <span className="text-xs uppercase tracking-widest text-secondary mt-1">Certified</span>
            </div>
          </div>
        </div>
        
        <div className="flex-1 bg-surface-container relative flex items-center justify-center p-12 md:p-24 overflow-hidden">
          <div className="w-full max-w-md bg-white p-10 shadow-2xl relative z-10 group overflow-hidden">
            <div className="aspect-[3/4] bg-surface-container-low mb-8 relative overflow-hidden">
              <img 
                className="w-full h-full object-cover grayscale-[20%] transition-transform duration-1000 group-hover:scale-105" 
                alt="Luxury hair oil bottle" 
                src={PRODUCTS[0].image} 
              />
            </div>
            <h3 className="text-2xl font-headline font-light text-primary mb-2">Velvet Radiance Serum</h3>
            <p className="text-xs tracking-widest text-secondary uppercase">R 750.00</p>
          </div>
          <div className="absolute bottom-12 right-12 writing-vertical-lr text-xs tracking-[0.4em] uppercase text-primary/20 pointer-events-none select-none">
            ESTABLISHED 2024
          </div>
        </div>
      </section>

      {/* Featured Products Restyled */}
      <section className="py-32 px-12 md:px-24">
        <div className="max-w-[1600px] mx-auto">
          <div className="mb-24 text-center">
            <span className="text-xs uppercase tracking-[0.3em] text-secondary mb-4 block">Product Selection</span>
            <h2 className="text-editorial-md text-primary">Signature Formulations</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-20 gap-y-32">
            {PRODUCTS.map((product) => (
              <div key={product.id} className="group border-t border-outline-variant pt-8">
                <Link to={`/product/${product.id}`} className="block aspect-[3/4] overflow-hidden mb-10 relative bg-surface-container-low">
                  <img 
                    className="w-full h-full object-cover grayscale-[10%] group-hover:grayscale-0 transition-all duration-700" 
                    alt={product.name} 
                    src={product.image} 
                  />
                </Link>
                <div className="space-y-6">
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-xl font-headline font-light text-primary">{product.name}</h3>
                    <span className="text-xs text-secondary">R {product.price.toFixed(2)}</span>
                  </div>
                  <p className="text-xs text-on-surface-variant font-body leading-relaxed line-clamp-2">
                    {product.description}. A high-performance elution for the modern aesthetic.
                  </p>
                  <Link 
                    to={`/product/${product.id}`}
                    className="w-full py-4 border border-outline-variant text-xs uppercase tracking-[0.3em] font-label hover:border-primary transition-all text-center block"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* New Shop Section Implementation */}
      <section className="py-40 px-12 md:px-24 bg-surface-container-low border-y border-outline-variant">
        <div className="max-w-[1600px] mx-auto">
          <div className="grid md:grid-cols-2 gap-24 items-center">
            <div className="space-y-12">
              <span className="text-xs uppercase tracking-[0.5em] text-secondary">The Collection</span>
              <h2 className="text-editorial-lg md:text-7xl font-headline font-light text-primary leading-tight">
                Shop the <br /> New Standard
              </h2>
              <p className="text-on-surface-variant font-body text-base leading-relaxed max-w-md">
                Our latest arrivals represent the pinnacle of minimalist beauty. Pure ingredients, sophisticated formulations, and timeless design.
              </p>
              <Link 
                to="/catalog" 
                className="inline-block border border-primary px-16 py-6 text-xs uppercase tracking-[0.3em] font-label hover:bg-primary hover:text-white transition-all duration-500"
              >
                Enter the Catalog
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-12">
              <div className="bg-white p-8 shadow-sm group hover:shadow-xl transition-all duration-500">
                <Link to={`/product/velvet-cleansing-milk`} className="block">
                  <div className="aspect-[4/5] bg-surface-container-low mb-6 overflow-hidden">
                    <img 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMxX9tjUduWsFGIUu6zm-MLsbFsAvEmwn_kR7RKBXvPZ_NvyouAcwhVF8Tlwdvh05w5k4q1ac10lfPL7sPyuYOxstg2iBf_Il06c8TvBl7YDH_h3bRsRWVR_5J577MFy2V3a5ZjHXNq53GR_BBHHGYLxbnOdvtYAhAkjsSWoOnpwu5BSgXrDyVx5f9R0GzAtl6Srg9zxv2VodJtYQ3ECZAiNJlV0y4hJo3tLQRUdj5c--WsIOL_fqs7NwEcY2aNlmdj9gwE3bVI55F" 
                      alt="Cleansing Milk" 
                      className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700" 
                    />
                  </div>
                  <h4 className="font-headline text-lg text-primary mb-1">Cleansing Milk</h4>
                  <p className="text-xs text-secondary tracking-widest uppercase">R 380.00</p>
                </Link>
              </div>
              <div className="bg-white p-8 shadow-sm mt-12 group hover:shadow-xl transition-all duration-500">
                <Link to={`/product/floral-essence-mist`} className="block">
                  <div className="aspect-[4/5] bg-surface-container-low mb-6 overflow-hidden">
                    <img 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuA52oT3ClQ3IWRF8tU_4FMoEMbgyJD_hDEzP4n1AxuvT9gmC11WrJBbtqUUwOyTnLoPWAQtBh45wGidrY0WIp-_1pNAaZYjrtErEnAwLRfQn7-mA3Q7pmwdWQX1nIyMVFmmWTwQkJAMQ9cGFGt7wz12Y5Su-SYhxrnsZ03ZKv3vctEvjr_M2ULWT6zdQyQ6i6vLtYcUVmuyR-JHzXEFSHRuBn-uPhQquXUGQuoFgXCrWzU505eLmMWbMPcbo1W2u6KOaVjLpg_hu-KC" 
                      alt="Floral Mist" 
                      className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700" 
                    />
                  </div>
                  <h4 className="font-headline text-lg text-primary mb-1">Floral Mist</h4>
                  <p className="text-xs text-secondary tracking-widest uppercase">R 320.00</p>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Set Section */}
      <section className="py-24 px-12 md:px-24">
        <div className="max-w-[1600px] mx-auto bg-surface-container border border-outline-variant flex flex-col md:flex-row items-center overflow-hidden">
          <div className="flex-1 p-12 md:p-20 space-y-8">
            <span className="text-xs uppercase tracking-[0.4em] text-secondary font-bold">Limited Offering</span>
            <h2 className="text-4xl text-primary font-headline font-light italic">The Botanical Vault</h2>
            <p className="text-on-surface-variant font-body text-sm leading-relaxed max-w-sm">
              A comprehensive 5-step ritual set designed for total hair and scalp restoration. Housed in our signature architectural packaging.
            </p>
            <div className="pt-4">
               <Link 
                to="/product/the-botanical-vault" 
                className="inline-block bg-primary text-white px-12 py-5 text-xs uppercase tracking-[0.3em] font-label font-bold hover:bg-primary-container transition-all"
              >
                Purchase Set — R 1200.00
              </Link>
            </div>
          </div>
          <div className="flex-1 aspect-square md:aspect-auto self-stretch overflow-hidden">
             <img 
               src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHidpPeWS4w65ueI2_V38OkfKIGdUL-ZESXTa7sqo90LJs_ACqtQHAf39RtK-ISLngHJz0f6sx5ice5g4rMxJgOVyrDowuJHBTYWKZTRS0HH6v0JXy0lCFI0ktxA3sWg2RRj5XJlcKVrnojZ2QwdvvutW1xCTCUaB-ZqJqYr_AuU_NKAh7aFj9KhtJwLK68nrCiZt1jD9ufTU9-8CqtKLPExHkwUNHkDDkebjippEmFX0HLipdgF2keoq4v91IrjMbOvLgU6pLoHgs" 
               alt="Botanical Vault" 
               className="w-full h-full object-cover grayscale-[10%] hover:grayscale-0 transition-all duration-1000"
             />
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-40 bg-surface-container-low px-12 text-center border-y border-outline-variant">
        <div className="max-w-3xl mx-auto space-y-12">
          <h2 className="text-4xl md:text-5xl font-headline font-light text-primary leading-tight">
            "MKLUXE is the intersection <br /> of science and serenity."
          </h2>
          <div className="w-12 h-px bg-primary mx-auto"></div>
          <p className="text-xs uppercase tracking-[0.4em] text-secondary">A Modern Standard</p>
        </div>
      </section>
    </div>
  );
}
