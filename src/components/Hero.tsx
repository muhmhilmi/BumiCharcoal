import { ArrowRight, ClipboardCheck } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-900">
      {/* Background with darker overlay for better text readability */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/247763/pexels-photo-247763.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Coconut Shell Charcoal Production"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-900/90"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        {/* Trust Badge */}
        <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-amber-500/10 border border-amber-500/30 rounded-full">
          <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
          <span className="text-amber-400 text-sm font-semibold tracking-wide uppercase">Direct Manufacturer & Exporter</span>
        </div>

        {/* Main Headline - More product-focused */}
        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
          Premium Coconut Shell<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">
            Charcoal Briquettes
          </span>
        </h1>

        {/* Sub-headline - Emphasizing transparency and specs */}
        <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
          Supply your business with high-calorific, low-ash charcoal. 
          <span className="text-white font-medium"> Bumi Charcoal</span> provides transparent technical specifications 
          and reliable global shipping for Shisha and BBQ industries.
        </p>

        {/* Primary B2B Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => scrollToSection('brand')}
            className="w-full sm:w-auto px-8 py-4 bg-amber-600 text-white font-bold rounded-lg hover:bg-amber-500 transition-all shadow-lg shadow-amber-600/20 flex items-center justify-center gap-2 group"
          >
            View Technical Specs
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="w-full sm:w-auto px-8 py-4 bg-white/5 backdrop-blur-sm text-white font-bold rounded-lg hover:bg-white/10 transition-all border border-white/20 flex items-center justify-center gap-2"
          >
            <ClipboardCheck size={20} className="text-amber-400" />
            Request Official Quotation
          </button>
        </div>

        {/* Industry-Specific Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 max-w-5xl mx-auto border-t border-white/10 pt-12">
          {[
            { value: '100%', label: 'Natural Coconut Shell' },
            { value: '7500+', label: 'Kcal/Kg Calorie' },
            { value: '< 3%', label: 'Ash Content' },
            { value: '2.5hr+', label: 'Burning Time' }
          ].map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="text-3xl md:text-4xl font-bold text-white group-hover:text-amber-400 transition-colors mb-1">{stat.value}</div>
              <div className="text-gray-500 text-xs font-bold uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 opacity-50">
        <div className="w-5 h-8 border-2 border-white/30 rounded-full flex items-start justify-center p-1">
          <div className="w-1 h-2 bg-amber-400 rounded-full animate-bounce"></div>
        </div>
      </div>
    </div>
  );
}