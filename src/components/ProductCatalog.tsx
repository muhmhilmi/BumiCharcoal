import { ArrowRight, CheckCircle, Flame, Clock } from 'lucide-react';

const products = [
  {
    id: 'cube',
    name: 'Cube Briquettes',
    use: 'Premium Shisha & Hookah',
    desc: 'Uniform shape for consistent heat. Low ash content ensures a pure shisha experience.',
    specs: '25x25x25mm / 26x26x26mm',
    availability: 'In Stock / Ready for Export',
    image: 'https://images.unsplash.com/photo-1610444583731-971759510855?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'hexagonal',
    name: 'Hexagonal Briquettes',
    use: 'High-End BBQ & Industrial',
    desc: 'Hexagonal shape with a center hole for optimized airflow and high-temperature stability.',
    specs: '50mm x 100mm / 50mm x 150mm',
    availability: 'Made to Order',
    image: 'https://images.unsplash.com/photo-1594498653385-d5172b532c00?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'finger',
    name: 'Finger Briquettes',
    use: 'Hookah & Specialized Grilling',
    desc: 'Cylindrical shape designed for specific heat profiles and niche market requirements.',
    specs: '20mm x 35mm / 20mm x 50mm',
    availability: 'In Stock',
    image: 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'bbq-lump',
    name: 'BBQ Special Varian',
    use: 'Household & Restaurant BBQ',
    desc: 'Engineered for easy ignition and long-burning time with 100% natural ingredients.',
    specs: 'Various Sizes Available',
    availability: 'Available for OEM',
    image: 'https://images.unsplash.com/photo-1534127392238-e74873b21629?auto=format&fit=crop&q=80&w=600'
  }
];

export default function ProductCatalog() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="brand" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 bg-amber-50 border border-amber-200 rounded-lg">
            <Flame className="text-amber-600" size={16} />
            <span className="text-amber-700 text-xs font-bold uppercase tracking-widest">Product Catalog</span>
          </div>
          <h2 className="text-4xl font-extrabold text-slate-900 mb-6">Our Briquette Variations</h2>
          <p className="text-slate-500 max-w-2xl leading-relaxed">
            Every product is manufactured from 100% natural coconut shell under strict quality control. 
            Designed to meet international standards for both professional and household use.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((item) => (
            <div key={item.id} className="flex flex-col bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 hover:shadow-xl transition-all group">
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4">
                  <span className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold text-slate-900 shadow-sm">
                    {item.availability}
                  </span>
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <span className="text-amber-600 text-[10px] font-bold uppercase tracking-[0.15em] mb-2">{item.use}</span>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.name}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-4 flex-grow italic">
                  "{item.desc}"
                </p>
                
                <div className="pt-4 border-t border-slate-200">
                  <div className="flex items-center gap-2 text-slate-700 mb-4">
                    <Clock size={14} className="text-amber-500" />
                    <span className="text-xs font-semibold">Specs: {item.specs}</span>
                  </div>
                  
                  <button 
                    onClick={() => scrollToSection('contact')}
                    className="w-full flex items-center justify-center gap-2 py-3 bg-white border border-slate-200 text-slate-900 text-sm font-bold rounded-xl hover:bg-slate-900 hover:text-white transition-all"
                  >
                    Inquire Now
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Technical Callout */}
        <div className="mt-16 p-8 bg-amber-600 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 text-white shadow-lg">
          <div className="flex items-center gap-4">
            <CheckCircle size={40} className="text-white/80 shrink-0" />
            <div>
              <h4 className="text-xl font-bold">Need Detailed Technical Data?</h4>
              <p className="text-amber-100 text-sm">Download our full technical specifications or request a lab test report.</p>
            </div>
          </div>
          <button 
            onClick={() => scrollToSection('facilities')}
            className="px-8 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-all shadow-xl"
          >
            View Tech Specs
          </button>
        </div>
      </div>
    </section>
  );
}