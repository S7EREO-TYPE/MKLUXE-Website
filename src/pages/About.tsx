import { Link } from 'react-router-dom';
import { Leaf, ShieldCheck, ArrowRight } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-surface min-h-screen">
      {/* Hero Section */}
      <section className="py-24 px-12 md:px-24 max-w-[1600px] mx-auto border-b border-outline-variant">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <div className="space-y-10">
            <span className="text-xs uppercase tracking-[0.4em] text-secondary font-bold">The Botanical Curator</span>
            <h1 className="text-editorial-lg md:text-8xl font-headline font-light text-primary leading-[1.1]">
              Quiet Luxury <br /> for the <span className="italic">Soul.</span>
            </h1>
            <p className="text-on-surface-variant font-body text-lg leading-relaxed max-w-md">
              We don't just display products; we curate an atmosphere of quiet luxury. MKLUXE is the convergence of clinical efficacy and botanical heritage.
            </p>
          </div>
          <div className="aspect-[4/5] bg-surface-container-low overflow-hidden">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5-iujWKV8BKsxjTYNnrwoxxv1nlRp3IXq_NOnezJJQQF44vXBi0eWrUqsSm0-ic_tvXdULvimysw1pvGOSwhxdSrwY5W6Um5-s6mXLkfVlCMRgAuYbzCDQYkMaik_X4Ka1UMxB6ETAdnNaqxKHn8GDixA_FmVB43F32FiGZsMkdAaS5_xoF_mkS88my4pQJK__ZCjonnC9R7YeTVFpGdrxPF1vfEQ2wApOgn7iqktxTLmX58a8T2epJ9BJZbhQR9spJ-_Is_ypXlc" 
              alt="Lush botanical greens" 
              className="w-full h-full object-cover grayscale-[15%]"
            />
          </div>
        </div>
      </section>

      {/* Narrative Section */}
      <section className="py-32 px-12 md:px-24 max-w-[1600px] mx-auto">
        <div className="grid md:grid-cols-2 gap-24 items-start">
          <div className="space-y-12">
            <div className="aspect-[4/5] bg-surface-container-low overflow-hidden">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBEinh1B1AQ1Kfn9hh0UKmR3WUQrXawow7fdM36iZcPdrhicE2HtfajmtR7X_PSkR2R6_JlSr4FR0oSFQ1xWcijbUru_xwFuR35GdasliKwr852xppQIIDMqvsc3lXW4l055hqkl5HsZKBtZm2D98eU46MDn8InYo_wgQqi3KlghpmT1v4XyySf4oI3URMQbHRWk9n_KOMfXqAqNETXYR0-76MzCvF3dpAy4WPNLyS0AW5wHjn-sNYMOfjSp8e9JE2MxJGykaZKqCSN" 
                alt="Crafting rituals" 
                className="w-full h-full object-cover grayscale-[20%]"
              />
            </div>
            <div className="space-y-4">
              <h3 className="text-3xl font-headline font-light italic text-primary">Heritage in Every Drop</h3>
              <div className="w-12 h-px bg-primary"></div>
            </div>
          </div>
          
          <div className="pt-12 space-y-16">
            <h2 className="text-editorial-md text-primary leading-tight">
              Crafting a New Legacy for <br /> <span className="italic text-secondary">Afro Hair & Skin.</span>
            </h2>
            <div className="space-y-8 text-on-surface-variant font-body text-base leading-relaxed max-w-md">
              <p>
                Born from a deep-seated need to see the majesty of Afro-textured hair celebrated with the same rigor as high-end luxury skincare, MKLUXE was founded in the pursuit of uncompromising quality.
              </p>
              <p>
                Our founder's journey began in a small botanical garden, where the ancient wisdom of Jamaican Black Castor Oil met the precision of modern green chemistry. This is more than cosmetics; it is a reclamation of self-care as a high-art form.
              </p>
              <blockquote className="text-2xl font-headline font-light italic text-primary pt-8 border-t border-outline-variant">
                "MKLUXE is my love letter to the architecture of our beauty—a testament that nature holds the ultimate luxury."
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* The Standard (Ingredients) */}
      <section className="py-32 bg-surface-container-low px-12 md:px-24">
        <div className="max-w-[1600px] mx-auto">
          <div className="text-center mb-24">
            <span className="text-xs uppercase tracking-[0.4em] text-secondary font-bold">Pure Provenance</span>
            <h2 className="text-editorial-md text-primary mt-6 italic">The Botanical Standard</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 border border-outline-variant">
            <div className="p-16 space-y-8 bg-white hover:bg-primary hover:text-white transition-all duration-500 flex flex-col group border-r border-outline-variant">
              <span className="text-xs uppercase tracking-widest text-secondary group-hover:text-white/60 font-bold">Essential 01</span>
              <h4 className="text-3xl font-headline font-light italic">Jamaican Black <br /> Castor Oil</h4>
              <p className="text-sm font-body leading-relaxed flex-grow">
                Traditional extraction methods preserve the high alkaline content, promoting thick, resilient hair growth from the follicle up.
              </p>
              <button className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] font-bold group-hover:text-white transition-colors">
                Learn More <ArrowRight size={12} />
              </button>
            </div>
            
            <div className="p-16 space-y-8 bg-surface-container-low hover:bg-primary hover:text-white transition-all duration-500 flex flex-col group border-r border-outline-variant">
              <span className="text-xs uppercase tracking-widest text-secondary group-hover:text-white/60 font-bold">Essential 02</span>
              <h4 className="text-3xl font-headline font-light italic">Rosemary Leaf <br /> Extract</h4>
              <p className="text-sm font-body leading-relaxed flex-grow">
                A potent antioxidant and scalp stimulant, chosen for its ability to increase cellular turnover and botanical freshness.
              </p>
              <button className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] font-bold group-hover:text-white transition-colors">
                Learn More <ArrowRight size={12} />
              </button>
            </div>
            
            <div className="p-16 space-y-8 bg-white hover:bg-primary hover:text-white transition-all duration-500 flex flex-col group">
              <span className="text-xs uppercase tracking-widest text-secondary group-hover:text-white/60 font-bold">Essential 03</span>
              <h4 className="text-3xl font-headline font-light italic">Cold-Pressed <br /> Biotin</h4>
              <p className="text-sm font-body leading-relaxed flex-grow">
                The structural foundation of hair and skin, delivered in its most bioavailable form for maximum absorption and sheen.
              </p>
              <button className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] font-bold group-hover:text-white transition-colors">
                Learn More <ArrowRight size={12} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="py-32 px-12 md:px-24 max-w-[1600px] mx-auto">
        <div className="grid md:grid-cols-2 gap-24 items-center">
          <div className="space-y-16">
            <h2 className="text-editorial-md text-primary leading-tight">
              Ethics in <br /> <span className="italic text-secondary">Every Formulation.</span>
            </h2>
            
            <div className="space-y-10">
              <div className="flex gap-6 items-start">
                <Leaf size={24} strokeWidth={1} className="text-primary mt-1" />
                <div className="space-y-2">
                  <h5 className="text-xs uppercase tracking-[0.2em] font-bold text-primary">Sustainable Sourcing</h5>
                  <p className="text-sm font-body text-on-surface-variant leading-relaxed max-w-sm">
                    We partner exclusively with ethical cooperatives in Jamaica and West Africa, ensuring fair trade and regenerative farming.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-6 items-start">
                <ShieldCheck size={24} strokeWidth={1} className="text-primary mt-1" />
                <div className="space-y-2">
                  <h5 className="text-xs uppercase tracking-[0.2em] font-bold text-primary">Clean Formulations</h5>
                  <p className="text-sm font-body text-on-surface-variant leading-relaxed max-w-sm">
                    Zero synthetic fragrances, parabens, or sulfates. We are 100% vegan and cruelty-free by design.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="aspect-square bg-surface-container-low overflow-hidden shadow-2xl">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9uWAvHv4Y3YHhdTQlJdb79QuLNrfFvHNmd1e85U3FD0aWvqGbvS96Z3WUW2Sv1muV8VisiGVkH4NDAsZpxk7oSsWsXn1BVU5hcQLPTbiOvxYxzEfm0PagClEPdCWYC87QTpcXh8OVBSN9bo95FWJx8IDVSSFaM10ysYQhMRGdU0Z6t_mi2g_nsUfAd3VklRVXsLZt6R84QvnAniMpbALCJzmjCGNwGPWFlS2S9RYKJw8fOputVb5FvizKGYCqGZC8KhHBh9SRQO2-" 
              alt="Botanical Serum" 
              className="w-full h-full object-cover grayscale-[10%]"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 bg-white border-y border-outline-variant text-center px-12">
        <div className="max-w-2xl mx-auto space-y-12">
          <h2 className="text-3xl md:text-5xl font-headline font-light italic text-primary">Experience the MKLUXE Ritual</h2>
          <Link 
            to="/catalog" 
            className="inline-block bg-primary text-white px-16 py-6 text-xs uppercase tracking-[0.3em] font-bold font-label hover:bg-primary-container transition-all"
          >
            Shop the Collection
          </Link>
        </div>
      </section>
    </div>
  );
}
