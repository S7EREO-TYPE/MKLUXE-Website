import { useState } from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { PRODUCTS } from '../constants';

const QUESTIONS = [
  {
    id: 1,
    text: "How would you describe your hair texture?",
    description: "Our botanical formulations are tailored to your hair's unique structural integrity.",
    options: [
      { id: 'a', label: 'Healthy & Thriving', value: 'fine' },
      { id: 'b', label: 'Slightly Damaged', value: 'wavy' },
      { id: 'c', label: 'Chemically Treated', value: 'curly' },
      { id: 'd', label: 'Severely Damaged', value: 'thick' }
    ],
    essence: "Cold-Pressed Ritual",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD5-iujWKV8BKsxjTYNnrwoxxv1nlRp3IXq_NOnezJJQQF44vXBi0eWrUqsSm0-ic_tvXdULvimysw1pvGOSwhxdSrwY5W6Um5-s6mXLkfVlCMRgAuYbzCDQYkMaik_X4Ka1UMxB6ETAdnNaqxKHn8GDixA_FmVB43F32FiGZsMkdAaS5_xoF_mkS88my4pQJK__ZCjonnC9R7YeTVFpGdrxPF1vfEQ2wApOgn7iqktxTLmX58a8T2epJ9BJZbhQR9spJ-_Is_ypXlc"
  },
  {
    id: 2,
    text: "What is your primary hair concern?",
    description: "Our curated elixirs target specific biological needs for profound results.",
    options: [
      { id: 'a', label: 'Dryness / Lack of Moisture', value: 'dry' },
      { id: 'b', label: 'Breakage / Shedding', value: 'breakage' },
      { id: 'c', label: 'Slow Growth', value: 'growth' },
      { id: 'd', label: 'Scalp Sensitivity', value: 'scalp' }
    ],
    essence: "Ceramide II Complex",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBu7ptkYwA8EVAhLaMlVmYvwwbTnLHcIPWTWqfCBhzqDof3wnXMsbGj82jvZzbSbCk4_hTVdSF75YZW-vQw7dALOAdlo9DNPnJqo9Z9F41GrFVQ5GB3cOX5CYxyTdT1B0dRSmrH4ngWHIlT2gKTq5y-5pdouuVXmP1qp49uXjOpzLJcC6-xIQFfMbn-i37_jpUyLhsPta-55g2Pj95eajetHxcwPS5Nt2R4jNUA_NsTulqGlCKn53aCMrcNtzntlJt-LT7wqZxRAjtC"
  }
];

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isFinished, setIsFinished] = useState(false);

  const handleSelect = (optionValue: string) => {
    setAnswers({ ...answers, [QUESTIONS[step].id]: optionValue });
    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      setIsFinished(true);
    }
  };

  const resetQuiz = () => {
    setStep(0);
    setAnswers({});
    setIsFinished(false);
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  if (isFinished) {
    return (
      <div className="bg-surface min-h-[calc(100vh-100px)] pt-32 pb-24 selection:bg-primary selection:text-white">
        <header className="px-8 md:px-24 max-w-screen-xl mx-auto mb-20 text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
            <div className="max-w-2xl">
              <span className="text-secondary font-body text-xs tracking-[0.2em] uppercase block mb-4">Results for your MKLUXE Hair Quiz</span>
              <h1 className="text-editorial-lg md:text-8xl font-headline font-light text-primary leading-none italic tracking-tight">Your Botanical Prescription</h1>
            </div>
            <div className="md:text-right border-t md:border-t-0 md:border-l border-outline-variant pt-8 md:pt-0 md:pl-12">
              <p className="text-secondary font-body text-xs tracking-widest uppercase mb-2">Curated On</p>
              <p className="font-headline italic text-2xl text-primary">Autumn Equinox, 2024</p>
            </div>
          </div>
        </header>

        <section className="px-8 md:px-24 max-w-screen-xl mx-auto mb-32">
          <div className="grid grid-cols-1 md:grid-cols-3 bg-surface-container-low overflow-hidden border border-outline-variant">
            <div className="p-16 md:border-r border-outline-variant flex flex-col justify-center">
              <h3 className="text-secondary font-body text-xs tracking-[0.3em] uppercase mb-12">The Profile</h3>
              <div className="space-y-10">
                <div>
                  <p className="text-primary/40 text-xs uppercase tracking-widest mb-2">Hair Texture</p>
                  <p className="font-headline text-3xl italic text-primary">Coily</p>
                </div>
                <div>
                  <p className="text-primary/40 text-xs uppercase tracking-widest mb-2">Primary Goal</p>
                  <p className="font-headline text-3xl italic text-primary">Fortification</p>
                </div>
                <div>
                  <p className="text-primary/40 text-xs uppercase tracking-widest mb-2">Moisture Level</p>
                  <p className="font-headline text-3xl italic text-primary">Low Porosity</p>
                </div>
              </div>
            </div>
            <div className="md:col-span-2 relative min-h-[500px]">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBq0-oN9CB9_Apiegn38e9OGUIZX3o9LNtz-Sfdvgu4xy3RSAjyShYSNNrGDNKVqyhT5Tg_VwADi0aUEAZOLojampP9kn7_K-rfR_9DXfWNzcnSHkx7cxgpFjxhjZLucS8ItEk8VKY7jEZ8N6z-QOYzanNAAWXM4plel4wInMCZyu7YnM14ywsrjNuTsfXArlhjrTQzLv2s4OPoOT50UKi9PElFHGeLXowV1Ib2wISkD-46621S0oVMIxE1zddWauNuWX_4GyOGJkQk" 
                alt="Prescription visual" 
                className="absolute inset-0 w-full h-full object-cover grayscale-[30%]"
              />
              <div className="absolute inset-0 bg-primary/20 backdrop-blur-[2px]"></div>
              <div className="absolute bottom-16 left-16 right-16">
                 <p className="font-headline text-2xl md:text-4xl text-white leading-relaxed italic max-w-lg">
                    "The scalp is the soil; the hair is the bloom. Your prescription focuses on deep fortification and cellular awakening."
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="px-8 md:px-24 max-w-screen-xl mx-auto">
          <div className="flex items-center justify-between mb-20">
            <h2 className="text-editorial-md text-primary italic">Recommended Ritual</h2>
            <div className="h-px flex-grow mx-16 bg-outline-variant"></div>
            <span className="text-xs uppercase tracking-[0.2em] text-secondary">Selected 03 Elements</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {PRODUCTS.slice(0, 3).map((product, idx) => (
              <div key={product.id} className="group">
                <div className="aspect-[3/4] bg-surface-container-low mb-8 relative overflow-hidden">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105" />
                  <div className="absolute top-6 left-6">
                    <span className="bg-white/90 backdrop-blur-sm px-4 py-2 text-xs uppercase tracking-widest text-primary font-bold">
                      {idx === 0 ? "Base Layer" : idx === 1 ? "Intensive" : "Support"}
                    </span>
                  </div>
                </div>
                <div className="space-y-4">
                  <h3 className="text-2xl font-headline font-light text-primary">{product.name}</h3>
                  <p className="text-on-surface-variant font-body text-sm leading-relaxed line-clamp-2">{product.description}</p>
                  <button className="w-full bg-primary text-white py-4 text-xs uppercase tracking-[0.3em] font-bold font-label hover:bg-primary-container transition-all">
                    Add to Ritual — R {product.price.toFixed(2)}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-40 px-8 md:px-24 max-w-screen-xl mx-auto pb-40">
           <div className="bg-primary text-white p-20 md:p-32 text-center rounded-sm relative overflow-hidden">
              <div className="relative z-10 space-y-12">
                <h2 className="text-4xl md:text-7xl font-headline font-light italic leading-tight">Adopt the Full Prescription</h2>
                <p className="text-white/60 font-body text-sm tracking-[0.2em] uppercase max-w-md mx-auto">
                  Purchase the complete ritual today and receive a curated botanical comb carved from sandalwood.
                </p>
                <div className="pt-8">
                  <button className="bg-white text-primary px-16 py-6 text-xs uppercase tracking-[0.4em] font-bold font-label hover:bg-surface-container transition-all">
                    Bundle Ritual — R 1800
                  </button>
                </div>
              </div>
           </div>
        </section>
      </div>
    );
  }

  const currentQuestion = QUESTIONS[step];

  return (
    <div className="bg-surface min-h-[calc(100vh-100px)] pt-32 pb-20 selection:bg-primary selection:text-white">
      <main className="max-w-screen-xl mx-auto px-12 md:px-24">
        <div className="mb-20">
          <span className="text-xs uppercase tracking-[0.4em] text-secondary mb-4 block">Discovery Journey</span>
          <div className="flex items-center gap-6">
            <div className="h-px w-12 bg-primary"></div>
            <span className="font-headline italic text-2xl text-primary">Question 0{step + 1} of 0{QUESTIONS.length}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
          <div className="lg:col-span-5 space-y-12 order-2 lg:order-1">
            <header>
              <h1 className="text-editorial-md md:text-7xl font-headline font-light text-primary leading-[1.1] mb-10 tracking-tight">
                {currentQuestion.text}
              </h1>
              <p className="text-on-surface-variant font-body text-sm leading-relaxed max-w-sm">
                {currentQuestion.description}
              </p>
            </header>

            <div className="space-y-4">
              {currentQuestion.options.map((option) => (
                <button
                  key={option.id}
                  onClick={() => handleSelect(option.value)}
                  className="group w-full flex items-center justify-between p-8 bg-surface-container-low hover:bg-white transition-all duration-300 text-left border-l-2 border-transparent hover:border-primary"
                >
                  <span className="font-label text-xs uppercase tracking-widest text-primary font-bold">{option.label}</span>
                  <ArrowRight size={16} className="text-secondary opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0" />
                </button>
              ))}
            </div>

            <div className="pt-12">
              <button 
                onClick={handleBack} 
                disabled={step === 0}
                className="inline-flex items-center gap-4 text-xs uppercase tracking-widest text-secondary hover:text-primary transition-colors disabled:opacity-30 disabled:pointer-events-none"
              >
                <ArrowLeft size={14} /> Previous
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="aspect-[4/5] w-full bg-surface-container-low overflow-hidden relative group">
              <img 
                src={currentQuestion.image} 
                alt="Editorial botanical" 
                className="w-full h-full object-cover grayscale-[20%] group-hover:scale-105 transition-transform duration-[2000ms]" 
              />
              <div className="absolute inset-0 border-[30px] border-surface/20 pointer-events-none"></div>
              
              <div className="absolute -bottom-8 -left-8 bg-surface-container-high p-8 shadow-sm">
                <span className="text-xs uppercase tracking-[0.2em] text-secondary font-bold mb-2 block">Primary Essence</span>
                <span className="font-headline italic text-2xl text-primary">{currentQuestion.essence}</span>
              </div>

              <div className="absolute top-12 -right-12 hidden xl:block">
                <div className="bg-white/40 backdrop-blur-xl p-10 w-72 border border-white/20">
                  <span className="font-headline text-5xl text-primary leading-tight block mb-6">Purest <br /> Origin.</span>
                  <p className="text-xs uppercase tracking-[0.2em] font-bold text-on-surface-variant leading-relaxed">
                    Our labs in Grasse utilize cold-press extraction to preserve vital cellular structures.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
