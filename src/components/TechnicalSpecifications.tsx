import { CheckCircle2, Info, Box, Flame, Droplets, Thermometer } from 'lucide-react';

const products = [
  {
    id: 'shisha-cube',
    name: 'Cube Briquettes',
    category: 'Shisha & Hookah',
    description: 'Our premium cube briquettes are designed for long-lasting shisha sessions with minimal ash and no odor.',
    image: 'https://images.unsplash.com/photo-1610444583731-971759510855?auto=format&fit=crop&q=80&w=800',
    tags: ['Best Seller', 'Export Grade'],
  },
  {
    id: 'bbq-hexa',
    name: 'Hexagonal Briquettes',
    category: 'BBQ & Grilling',
    description: 'The hexagonal shape allows for better airflow and consistent heat distribution, ideal for high-end BBQ.',
    image: 'https://images.unsplash.com/photo-1594498653385-d5172b532c00?auto=format&fit=crop&q=80&w=800',
    tags: ['High Heat', 'Industrial'],
  },
  {
    id: 'shisha-finger',
    name: 'Finger Briquettes',
    category: 'Shisha & Hookah',
    description: 'Cylindrical shaped briquettes that offer a unique heat profile for specific hookah preferences.',
    image: 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&q=80&w=800',
    tags: ['Custom Shape'],
  }
];

const technicalSpecs = [
  { label: 'Raw Material', value: '100% Natural Coconut Shell', icon: <Box size={18} /> },
  { label: 'Fixed Carbon', value: '75% - 85%', icon: <Flame size={18} /> },
  { label: 'Ash Content', value: '2.0% - 3.0% (Natural White/Grey)', icon: <Info size={18} /> },
  { label: 'Moisture Level', value: 'Max 5% - 6%', icon: <Droplets size={18} /> },
  { label: 'Calorific Value', value: '7,200 - 7,500 kcal/kg', icon: <Thermometer size={18} /> },
  { label: 'Burning Time', value: '2.5 - 3 Hours (Premium Grade)', icon: <Flame size={18} /> },
];

export default function BumiCharcoal() {
  return (
    <section id="brand" className="py-24 bg-white text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="text-sm font-bold text-amber-600 tracking-widest uppercase mb-2">Our Products</h2>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
              Honest & Transparent <br /> Technical Specifications
            </h3>
            <p className="text-slate-500 max-w-lg">
              We believe in business integrity. All data below represents our actual production standards, ensuring you receive exactly what you ordered.
            </p>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {products.map((product) => (
            <div key={product.id} className="group bg-slate-50 rounded-2xl overflow-hidden border border-slate-100 hover:shadow-2xl transition-all">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  {product.tags.map(tag => (
                    <span key={tag} className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-6">
                <span className="text-amber-600 text-xs font-bold uppercase tracking-widest">{product.category}</span>
                <h4 className="text-2xl font-bold mt-1 mb-3 text-slate-900">{product.name}</h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Technical Specification Table Section */}
        <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-white shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div>
              <h4 className="text-3xl font-bold mb-6 flex items-center gap-3">
                <CheckCircle2 className="text-amber-500" size={32} />
                Technical Standards
              </h4>
              <p className="text-slate-400 mb-8 leading-relaxed">
                As a direct manufacturer, PT Bumi Perkasa Nanjaya ensures every batch of 
                <span className="text-white font-semibold"> Bumi Charcoal</span> meets the following international export requirements:
              </p>
              
              <div className="space-y-4">
                {technicalSpecs.map((spec) => (
                  <div key={spec.label} className="flex items-center justify-between py-3 border-b border-white/10 group">
                    <div className="flex items-center gap-3 text-slate-300 group-hover:text-amber-400 transition-colors">
                      {spec.icon}
                      <span className="text-sm font-medium">{spec.label}</span>
                    </div>
                    <span className="font-bold text-white tracking-wide">{spec.value}</span>
                  </div>
                ))}
              </div>

              {/* Transparency Note as requested */}
              <div className="mt-10 p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl flex gap-4">
                <Info className="text-amber-500 shrink-0" size={20} />
                <p className="text-xs text-slate-400 leading-relaxed italic">
                  <strong>Transparency Note:</strong> Technical specifications may experience minor variations depending on the production batch and buyer's specific requirements (custom grade). We provide COA (Certificate of Analysis) for every shipment.
                </p>
              </div>
            </div>

            <div className="hidden lg:block relative">
              <div className="absolute -inset-4 bg-amber-500/20 blur-3xl rounded-full"></div>
              <img 
                src="https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Quality Inspection" 
                className="relative rounded-2xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}