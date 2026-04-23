import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const POSTS = [
  {
    id: 1,
    category: "Ritual",
    title: "The Art of the Scalp Massage",
    excerpt: "Discover why three minutes of circular motion is the secret to biological hair integrity.",
    date: "April 2024",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBEinh1B1AQ1Kfn9hh0UKmR3WUQrXawow7fdM36iZcPdrhicE2HtfajmtR7X_PSkR2R6_JlSr4FR0oSFQ1xWcijbUru_xwFuR35GdasliKwr852xppQIIDMqvsc3lXW4l055hqkl5HsZKBtZm2D98eU46MDn8InYo_xwFuR35GdasliKwr852xppQIIDMqvsc3lXW4l055hqkl5HsZKBtZm2D98eU46MDn8InYo_wgQqi3KlghpmT1v4XyySf4oI3URMQbHRWk9n_KOMfXqAqNETXYR0-76MzCvF3dpAy4WPNLyS0AW5wHjn-sNYMOfjSp8e9JE2MxJGykaZKqCSN"
  },
  {
    id: 2,
    category: "Science",
    title: "Cold-Pressed vs. Distilled",
    excerpt: "Understanding the molecular stability of our ingredients and why extraction method matters.",
    date: "March 2024",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBggOVdEbwfqqWA2m8Yd72E-Tlg7UpFCebIe8lC4dUtF72wc5eg8H9vC2rqzAJhtsdDGArTT_TuvgDEnNUrQq7k1sEPJNdei_rFTbSuYnzR3-hdbBTWxW1dhaK-Ofb0DhIOUu5DCw4G1DDdb-I4mitRLiligs4fGPCmF8k2wVBZk2rUDR0Et5uQLi34d5YXLMZUSxrVKcMFnehItZTLIMeva9z8m6AyO-ynuXLQwpJnkWQb1u33m2yiSA86uLzj1RbnMQTBCAFM9rlS"
  },
  {
    id: 3,
    category: "Aesthetic",
    title: "Minimalism in the Vanity",
    excerpt: "How reducing your routine to essential high-performance elixirs enhances modern clarity.",
    date: "February 2024",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD5-iujWKV8BKsxjTYNnrwoxxv1nlRp3IXq_NOnezJJQQF44vXBi0eWrUqsSm0-ic_tvXdULvimysw1pvGOSwhxdSrwY5W6Um5-s6mXLkfVlCMRgAuYbzCDQYkMaik_X4Ka1UMxB6ETAdnNaqxKHn8GDixA_FmVB43F32FiGZsMkdAaS5_xoF_mkS88my4pQJK__ZCjonnC9R7YeTVFpGdrxPF1vfEQ2wApOgn7iqktxTLmX58a8T2epJ9BJZbhQR9spJ-_Is_ypXlc"
  }
];

export default function Journal() {
  return (
    <div className="bg-surface min-h-screen">
      <header className="py-32 px-12 md:px-24 max-w-[1600px] mx-auto text-center border-b border-outline-variant">
        <span className="text-xs uppercase tracking-[0.4em] text-secondary mb-6 block">The MKLUXE Journal</span>
        <h1 className="text-editorial-lg md:text-8xl font-headline font-light text-primary mb-8 italic">The Journal.</h1>
        <p className="text-on-surface-variant font-body text-base max-w-xl mx-auto leading-relaxed">
          Reflections on botanical integrity, modern rituals, and the pursuit of quiet luxury.
        </p>
      </header>

      <section className="py-24 px-12 md:px-24">
        <div className="max-w-[1600px] mx-auto space-y-40">
          {POSTS.map((post, idx) => (
            <div key={post.id} className={`grid md:grid-cols-12 gap-20 items-center ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
              <div className={`md:col-span-7 ${idx % 2 !== 0 ? 'md:order-2' : ''}`}>
                <div className="aspect-[16/9] bg-surface-container-low overflow-hidden group">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" />
                </div>
              </div>
              <div className={`md:col-span-5 space-y-8 ${idx % 2 !== 0 ? 'md:order-1' : ''}`}>
                <div className="flex gap-4 items-center">
                  <span className="text-xs uppercase tracking-[0.3em] text-secondary font-bold">{post.category}</span>
                  <div className="w-8 h-px bg-outline-variant"></div>
                  <span className="text-xs uppercase tracking-[0.3em] text-outline-variant">{post.date}</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-headline font-light text-primary leading-tight hover:opacity-70 transition-opacity">
                  <Link to="/journal">{post.title}</Link>
                </h2>
                <p className="text-on-surface-variant font-body text-base leading-relaxed">
                  {post.excerpt} Our dedication to the architecture of beauty requires a deep understanding of botanical science.
                </p>
                <Link to="/journal" className="inline-flex items-center gap-4 text-xs uppercase tracking-[0.3em] font-label font-bold text-primary group">
                  Read Entry <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-32 bg-surface-container-low px-12 border-y border-outline-variant text-center">
        <div className="max-w-2xl mx-auto space-y-12">
          <h2 className="text-editorial-md italic text-primary">Join the Curated Life</h2>
          <p className="text-on-surface-variant font-body text-sm max-w-md mx-auto">
            Receive exclusive insights on botanical science and early access to our seasonal rituals.
          </p>
          <div className="flex border-b border-primary max-w-md mx-auto pb-4">
             <input type="email" placeholder="Email Address" className="bg-transparent border-none w-full focus:ring-0 text-sm font-label uppercase tracking-widest placeholder:text-outline-variant" />
             <button className="text-xs uppercase font-bold tracking-[0.3em]">Subscribe</button>
          </div>
        </div>
      </section>
    </div>
  );
}
