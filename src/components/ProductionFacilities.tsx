import { Factory, Gauge, Shield, CheckCircle2 } from 'lucide-react';

export default function ProductionFacilities() {
  const capabilities = [
    {
      title: 'Production Capacity',
      value: '500+ tons',
      period: 'per month',
      description: 'Large-scale manufacturing capability with room for expansion'
    },
    {
      title: 'Quality Control',
      value: '99.9%',
      period: 'pass rate',
      description: 'Rigorous testing at multiple production stages'
    },
    {
      title: 'Operating Hours',
      value: '24/7',
      period: 'continuous',
      description: 'Round-the-clock operations for consistent supply'
    },
    {
      title: 'Automation Level',
      value: '85%',
      period: 'automated',
      description: 'Advanced machinery ensuring precision and efficiency'
    }
  ];

  const processes = [
    { step: '01', title: 'Raw Material Selection', description: 'Premium coconut shell sorting and cleaning' },
    { step: '02', title: 'Carbonization', description: 'Advanced kiln technology for optimal burn characteristics' },
    { step: '03', title: 'Crushing & Mixing', description: 'Precision grinding and natural binder integration' },
    { step: '04', title: 'Briquetting', description: 'High-pressure molding for consistent shape and density' },
    { step: '05', title: 'Drying', description: 'Controlled moisture reduction to exact specifications' },
    { step: '06', title: 'Quality Testing', description: 'Laboratory analysis and performance verification' },
    { step: '07', title: 'Packaging', description: 'Export-grade packaging with brand protection' },
    { step: '08', title: 'Storage & Logistics', description: 'Climate-controlled warehousing and shipping' }
  ];

  const equipment = [
    'High-efficiency carbonization kilns',
    'Automated crushing and grinding systems',
    'Hydraulic briquette press machines',
    'Industrial drying chambers',
    'Advanced testing laboratory',
    'Automated packaging lines'
  ];

  return (
    <div className="bg-slate-900 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-amber-500/20 rounded-full mb-6">
            <span className="text-amber-400 font-semibold text-sm">Production Facilities</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            World-Class Manufacturing<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">
              Infrastructure
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            State-of-the-art production facilities equipped with advanced technology
            and rigorous quality control systems
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="relative h-96 rounded-2xl overflow-hidden">
            <img
              src="https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Production Facility"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent flex items-end">
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-2">Main Production Complex</h3>
                <p className="text-gray-300">12,000 m² manufacturing facility</p>
              </div>
            </div>
          </div>
          <div className="relative h-96 rounded-2xl overflow-hidden">
            <img
              src="https://images.pexels.com/photos/1797428/pexels-photo-1797428.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Quality Control Lab"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent flex items-end">
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-2">Testing Laboratory</h3>
                <p className="text-gray-300">Advanced quality control center</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {capabilities.map((cap, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl p-6 text-white"
            >
              <div className="text-4xl font-bold mb-1">{cap.value}</div>
              <div className="text-amber-100 text-sm mb-3">{cap.period}</div>
              <div className="h-px bg-white/30 mb-3"></div>
              <div className="font-semibold mb-2">{cap.title}</div>
              <div className="text-sm text-amber-100">{cap.description}</div>
            </div>
          ))}
        </div>

        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-12 mb-16">
          <div className="flex items-center gap-3 mb-8">
            <Factory className="text-amber-400" size={32} />
            <h3 className="text-3xl font-bold text-white">Production Process Flow</h3>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {processes.map((process, index) => (
              <div key={index} className="relative">
                <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-lg p-6 hover:scale-105 transition-transform">
                  <div className="text-5xl font-bold text-blue-300/30 mb-2">{process.step}</div>
                  <h4 className="text-lg font-bold mb-2">{process.title}</h4>
                  <p className="text-sm text-blue-100">{process.description}</p>
                </div>
                {index < processes.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                    <div className="w-6 h-6 bg-amber-400 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-slate-900 rounded-full"></div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <Gauge className="text-amber-400" size={32} />
              <h3 className="text-2xl font-bold text-white">Advanced Equipment</h3>
            </div>
            <div className="space-y-3">
              {equipment.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="text-green-400 flex-shrink-0" size={20} />
                  <span className="text-gray-300">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="text-amber-400" size={32} />
              <h3 className="text-2xl font-bold text-white">Safety & Standards</h3>
            </div>
            <div className="space-y-4">
              <div>
                <h4 className="text-lg font-semibold text-white mb-2">Operational Safety</h4>
                <p className="text-gray-400 text-sm">Comprehensive safety protocols and employee training programs ensuring zero-incident workplace</p>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-white mb-2">Quality Assurance</h4>
                <p className="text-gray-400 text-sm">Multi-stage testing and verification processes aligned with international standards</p>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-white mb-2">Environmental Controls</h4>
                <p className="text-gray-400 text-sm">Emission monitoring and waste management systems exceeding regulatory requirements</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
