export default function Contact() {
  return (
    <div className="bg-surface min-h-screen">
      <header className="py-32 px-12 md:px-24 max-w-[1600px] mx-auto text-center border-b border-outline-variant">
        <span className="text-xs uppercase tracking-[0.4em] text-secondary mb-6 block">Customer Concierge</span>
        <h1 className="text-editorial-lg md:text-8xl font-headline font-light text-primary mb-8 italic">Contact Us.</h1>
        <p className="text-on-surface-variant font-body text-base max-w-xl mx-auto leading-relaxed">
          Our team of botanical specialists is here to assist with your ritual selection and order inquiries.
        </p>
      </header>

      <section className="py-24 px-12 md:px-24 max-w-[1600px] mx-auto">
        <div className="grid md:grid-cols-2 gap-24">
          {/* Contact Info */}
          <div className="space-y-20">
            <div className="space-y-12">
              <div className="space-y-4">
                <span className="text-xs uppercase tracking-[0.3em] font-bold text-secondary">General Inquiries</span>
                <p className="text-2xl font-headline text-primary">concierge@mkluxe.com</p>
              </div>
              <div className="space-y-4">
                <span className="text-xs uppercase tracking-[0.3em] font-bold text-secondary">Order Support</span>
                <p className="text-2xl font-headline text-primary">orders@mkluxe.com</p>
              </div>
              <div className="space-y-4">
                <span className="text-xs uppercase tracking-[0.3em] font-bold text-secondary">Aesthetic Standard</span>
                <p className="text-on-surface-variant font-body text-sm leading-relaxed max-w-xs">
                  Johannesburg Atelier <br />
                  100 Main Street, Sandton 2146 <br />
                  Johannesburg, South Africa
                </p>
              </div>
            </div>

            <div className="aspect-square bg-surface-container-low overflow-hidden">
               <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9uWAvHv4Y3YHhdTQlJdb79QuLNrfFvHNmd1e85U3FD0aWvqGbvS96Z3WUW2Sv1muV8VisiGVkH4NDAsZpxk7oSsWsXn1BVU5hcQLPTbiOvxYxzEfm0PagClEPdCWYC87QTpcXh8OVBSN9bo95FWJx8IDVSSFaM10ysYQhMRGdU0Z6t_mi2g_nsUfAd3VklRVXsLZt6R84QvnAniMpbALCJzmjCGNwGPWFlS2S9RYKJw8fOputVb5FvizKGYCqGZC8KhHBh9SRQO2-" 
                alt="MKLUXE Atelier Detail" 
                className="w-full h-full object-cover grayscale"
              />
            </div>
          </div>

          {/* Form */}
          <div className="bg-surface-container-low p-12 md:p-20 border border-outline-variant">
            <form className="space-y-12" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-[0.2em] font-bold text-secondary">Full Name</label>
                <input type="text" className="w-full bg-transparent border-b border-primary py-4 font-body text-sm focus:ring-0 placeholder:text-outline-variant" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-[0.2em] font-bold text-secondary">Email Address</label>
                <input type="email" className="w-full bg-transparent border-b border-primary py-4 font-body text-sm focus:ring-0 placeholder:text-outline-variant" placeholder="email@example.com" />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-[0.2em] font-bold text-secondary">Inquiry Type</label>
                <select className="w-full bg-transparent border-b border-primary py-4 font-body text-sm focus:ring-0 appearance-none">
                  <option>Ritual Consultation</option>
                  <option>Shipping Inquiry</option>
                  <option>Partnership</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-[0.2em] font-bold text-secondary">Your Message</label>
                <textarea rows={4} className="w-full bg-transparent border-b border-primary py-4 font-body text-sm focus:ring-0 placeholder:text-outline-variant resize-none" placeholder="How can we assist you?"></textarea>
              </div>
              <button className="w-full bg-primary text-white py-6 uppercase font-label text-xs tracking-[0.4em] font-bold hover:bg-primary-container transition-all">
                Submit Inquiry
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
