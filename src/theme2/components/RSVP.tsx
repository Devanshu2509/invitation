import { useState } from 'react';

export default function RSVP() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Add form submission logic here (Web3Forms, Formspree, etc.)
  };

  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-[#020617] to-[#0B1120] relative border-t-[1px] border-[#1E293B]">
      <div className="max-w-3xl mx-auto px-6 text-center">
        
        <h2 className="text-3xl md:text-5xl font-serif text-[#F8FAFC] mb-4 font-light">R.S.V.P</h2>
        <p className="text-[#94A3B8] font-sans text-sm md:text-base font-light mb-12">Kindly reply by the 10th of May, 2026</p>

        {submitted ? (
          <div className="p-12 border-[1px] border-[#334155] bg-[#0F172A]/50">
            <h3 className="text-2xl font-serif text-[#E2E8F0] mb-2 font-light">Thank You</h3>
            <p className="text-[#94A3B8] font-light">We look forward to seeing you.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="text-left space-y-8 bg-[#0F172A]/40 p-8 md:p-12 border-[1px] border-[#1E293B] rounded-sm">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Floating Label Inputs */}
              <div className="relative">
                <input type="text" id="name" required className="block w-full px-0 py-3 text-sm text-[#F8FAFC] bg-transparent border-0 border-b-[1px] border-[#334155] appearance-none focus:outline-none focus:ring-0 focus:border-[#E2E8F0] peer" placeholder=" " />
                <label htmlFor="name" className="absolute text-sm text-[#64748B] font-light tracking-wide duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#E2E8F0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Full Name</label>
              </div>

              <div className="relative">
                <input type="email" id="email" required className="block w-full px-0 py-3 text-sm text-[#F8FAFC] bg-transparent border-0 border-b-[1px] border-[#334155] appearance-none focus:outline-none focus:ring-0 focus:border-[#E2E8F0] peer" placeholder=" " />
                <label htmlFor="email" className="absolute text-sm text-[#64748B] font-light tracking-wide duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#E2E8F0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Email Address</label>
              </div>
            </div>

            <div className="relative">
              <select id="attendance" className="block w-full px-0 py-3 text-sm text-[#F8FAFC] bg-transparent border-0 border-b-[1px] border-[#334155] appearance-none focus:outline-none focus:ring-0 focus:border-[#E2E8F0] peer font-light">
                <option value="joyfully_accepts" className="bg-[#0F172A]">Joyfully Accepts</option>
                <option value="regretfully_declines" className="bg-[#0F172A]">Regretfully Declines</option>
              </select>
              <div className="absolute right-0 top-4 pointer-events-none text-[#64748B]">▼</div>
            </div>

            <button type="submit" className="w-full py-4 mt-4 bg-[#E2E8F0] text-[#020617] text-xs tracking-[0.3em] uppercase font-medium hover:bg-white transition-colors duration-300 rounded-sm">
              Send Reply
            </button>
          </form>
        )}
      </div>
    </section>
  );
}