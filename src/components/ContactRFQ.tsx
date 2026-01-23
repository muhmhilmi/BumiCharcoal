import { Mail, Phone, Globe, Send, CreditCard, Ship, ShieldCheck } from 'lucide-react';

export default function ContactRFQ() {
  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left Side: Contact Info & Payment Terms */}
          <div>
            <h2 className="text-amber-600 font-bold uppercase tracking-widest text-sm mb-4">Get in Touch</h2>
            <h3 className="text-4xl font-extrabold text-slate-900 mb-6">Ready to Scale Your Supply?</h3>
            <p className="text-slate-600 mb-10 leading-relaxed">
              Submit your requirements below. Our export team will review your request and provide an 
              <strong> Official Quotation within 24-48 hours.</strong>
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white shadow-md rounded-xl flex items-center justify-center text-amber-600 shrink-0">
                  <CreditCard size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Preferred Payment Method</h4>
                  <p className="text-sm text-slate-500 mb-2">We prioritize efficiency and security in every transaction.</p>
                  <span className="inline-block bg-amber-100 text-amber-700 text-xs font-bold px-3 py-1 rounded-full">
                    Telegraphic Transfer (T/T) Recommended
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white shadow-md rounded-xl flex items-center justify-center text-amber-600 shrink-0">
                  <Ship size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Shipping Terms</h4>
                  <p className="text-sm text-slate-500">Flexible Incoterms for global shipping: <strong>FOB, CNF, or CIF</strong> based on your preference.</p>
                </div>
              </div>
            </div>

            {/* Direct Contact */}
            <div className="p-6 bg-slate-900 rounded-2xl text-white">
              <p className="text-amber-400 font-bold text-sm mb-4 uppercase tracking-widest">Direct Contact</p>
              <div className="space-y-4">
                <a href="mailto:sales@bumicharcoal.com" className="flex items-center gap-3 hover:text-amber-400 transition-colors">
                  <Mail size={18} />
                  <span className="text-sm">sales@bumicharcoal.com</span>
                </a>
                <a href="https://wa.me/yournumber" className="flex items-center gap-3 hover:text-amber-400 transition-colors">
                  <Phone size={18} />
                  <span className="text-sm">+62 8XX XXXX XXXX (WhatsApp)</span>
                </a>
                <div className="flex items-center gap-3 text-slate-400">
                  <Globe size={18} />
                  <span className="text-sm text-slate-400">Jakarta / Cirebon, Indonesia</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Professional RFQ Form */}
          <div className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl border border-slate-100">
            <h4 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
              <Send className="text-amber-600" size={24} />
              Request Official Quotation
            </h4>
            
            <form className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Full Name</label>
                  <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-all" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Company Name</label>
                  <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-all" placeholder="Global Trade Ltd." />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Work Email</label>
                <input type="email" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-all" placeholder="john@company.com" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Product Interest</label>
                  <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-all">
                    <option>Cube Briquettes (Shisha)</option>
                    <option>Hexagonal Briquettes (BBQ)</option>
                    <option>Finger Briquettes (Shisha)</option>
                    <option>Custom/OEM Specification</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Order Quantity (MOQ: 1 FCL)</label>
                  <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-all">
                    <option>1 x 20ft Container</option>
                    <option>2 x 20ft Container</option>
                    <option>1 x 40ft HC Container</option>
                    <option>Contract (Monthly Basis)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Destination Port</label>
                <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-all" placeholder="e.g., Jebel Ali, Dubai / Hamburg, Germany" />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Additional Requirements</label>
                <textarea rows={4} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-all" placeholder="Packaging details, specific specs, or timing..."></textarea>
              </div>

              <button className="w-full bg-amber-600 hover:bg-amber-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-amber-600/20 transition-all flex items-center justify-center gap-2 uppercase tracking-widest text-sm">
                Submit Request
                <ShieldCheck size={20} />
              </button>
              
              <p className="text-[10px] text-center text-slate-400 mt-4">
                By submitting this form, you agree to our professional business terms and data privacy policy.
              </p>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}