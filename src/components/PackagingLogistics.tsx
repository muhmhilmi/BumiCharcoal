import { Box, Truck, Scale, CheckCircle } from 'lucide-react';

const logisticsDetails = [
  {
    title: 'Minimum Order Quantity (MOQ)',
    value: '1 x 20ft Container (FCL)',
    desc: 'Approximately 18 - 20 Tons depending on packaging type.',
    icon: <Truck size={24} className="text-amber-500" />
  },
  {
    title: 'Standard Packaging',
    value: '10kg / 20kg Master Carton',
    desc: 'Double-walled corrugated boxes with inner plastic lining for moisture protection.',
    icon: <Box size={24} className="text-amber-500" />
  },
  {
    title: 'OEM & Custom Branding',
    value: 'Available for FCL Orders',
    desc: 'Full support for custom inner box designs and private labeling.',
    icon: <CheckCircle size={24} className="text-amber-500" />
  },
  {
    title: 'Loading Capacity',
    value: 'Up to 26 Tons (40ft HC)',
    desc: 'Optimized palletizing to ensure maximum safety and volume efficiency.',
    icon: <Scale size={24} className="text-amber-500" />
  }
];

export default function PackagingLogistics() {
  return (
    <section id="packaging" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Left Side: Visual Logistics */}
          <div className="lg:w-1/2 relative">
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=600" 
                alt="Container Loading" 
                className="rounded-2xl shadow-lg h-64 w-full object-cover"
              />
              <img 
                src="https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=600" 
                alt="Master Carton Packaging" 
                className="rounded-2xl shadow-lg h-64 w-full object-cover mt-8"
              />
            </div>
            {/* Float Badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-amber-600 text-white p-6 rounded-2xl shadow-2xl text-center border-4 border-white">
              <p className="text-xs font-bold uppercase tracking-widest opacity-80">Standard MOQ</p>
              <p className="text-3xl font-black">1 FCL</p>
            </div>
          </div>

          {/* Right Side: Information */}
          <div className="lg:w-1/2">
            <h2 className="text-amber-600 font-bold uppercase tracking-widest text-sm mb-4">Packaging & Logistics</h2>
            <h3 className="text-4xl font-extrabold text-slate-900 mb-6 leading-tight">
              Export-Ready Bulk <br /> Packaging Solutions
            </h3>
            <p className="text-slate-600 mb-10 leading-relaxed">
              To maintain product integrity and ensure cost-efficiency for our global partners, 
              Bumi Charcoal operates exclusively on a <strong>Full Container Load (FCL)</strong> basis. 
              This ensures that the charcoal is not mixed with other commodities and arrives in perfect condition.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {logisticsDetails.map((item, idx) => (
                <div key={idx} className="p-5 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors group">
                  <div className="mb-4 group-hover:scale-110 transition-transform">{item.icon}</div>
                  <h4 className="text-slate-900 font-bold text-sm mb-1">{item.title}</h4>
                  <p className="text-amber-600 font-bold text-lg mb-2">{item.value}</p>
                  <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* OEM Call to Action */}
        <div className="mt-16 p-8 bg-slate-900 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h4 className="text-white font-bold text-xl mb-2">Looking for Private Label (OEM)?</h4>
            <p className="text-slate-400 text-sm">We provide full custom design services for your 1kg, 2kg, or 5kg inner boxes within the FCL order.</p>
          </div>
          <button className="bg-amber-600 hover:bg-amber-500 text-white px-8 py-3 rounded-xl font-bold transition-all shrink-0">
            Discuss Branding
          </button>
        </div>
      </div>
    </section>
  );
}