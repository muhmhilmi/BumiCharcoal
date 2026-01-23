import { 
    Search, 
    FlaskConical, 
    FileCheck, 
    Factory, 
    Truck, 
    CheckCircle,
    ShieldCheck,
    SearchCode,
    Layers
  } from 'lucide-react';
  
  const steps = [
    {
      title: 'RFQ & Consultation',
      desc: 'Submit your specific requirements, grade preferences, and destination port.',
      icon: <Search className="text-amber-500" size={28} />
    },
    {
      title: 'Sample Evaluation',
      desc: 'We send samples to your location to ensure the quality matches your standards.',
      icon: <FlaskConical className="text-amber-500" size={28} />
    },
    {
      title: 'Contract & Payment',
      desc: 'Formalizing the agreement with transparent terms (FOB/CIF) and secure payment.',
      icon: <FileCheck className="text-amber-500" size={28} />
    },
    {
      title: 'Mass Production',
      desc: 'Briquettes are produced and carbonized with strict moisture control.',
      icon: <Factory className="text-amber-500" size={28} />
    },
    {
      title: 'Quality Inspection',
      desc: 'Final visual and laboratory checks before the stuffing process.',
      icon: <ShieldCheck className="text-amber-500" size={28} />
    },
    {
      title: 'Global Shipment',
      desc: 'Loading and dispatching with all necessary export documentation (COA, MSDS).',
      icon: <Truck className="text-amber-500" size={28} />
    }
  ];
  
  const qcProtocols = [
    { 
      title: 'Raw Material Screening', 
      desc: 'Selecting only mature coconut shells to ensure high calorific value.',
      icon: <Layers size={20} />
    },
    { 
      title: 'Moisture Control', 
      desc: 'Oven-dried at precise temperatures to maintain moisture below 6%.',
      icon: <SearchCode size={20} />
    },
    { 
      title: 'Lab Testing', 
      desc: 'Independent 3rd party laboratory testing available upon request.',
      icon: <CheckCircle size={20} />
    }
  ];
  
  export default function ExportWorkflow() {
    return (
      <section id="facilities" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header Section */}
          <div className="text-center mb-20">
            <h2 className="text-amber-600 font-bold tracking-[0.2em] uppercase text-sm mb-4">Operational Excellence</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">
              Simplified Export Journey
            </h3>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">
              We’ve streamlined our supply chain to ensure a transparent, hassle-free 
              experience for international buyers.
            </p>
          </div>
  
          {/* Step-by-Step Workflow */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 relative">
            {/* Connector Line (Desktop) */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -z-0"></div>
            
            {steps.map((step, index) => (
              <div key={index} className="relative z-10 group">
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 group-hover:shadow-xl group-hover:-translate-y-2 transition-all duration-300">
                  <div className="w-16 h-16 bg-slate-900 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-amber-500/10 transition-transform group-hover:scale-110">
                    {step.icon}
                  </div>
                  <div className="absolute top-8 right-8 text-4xl font-black text-slate-100 group-hover:text-amber-500/10 transition-colors">
                    0{index + 1}
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
  
          {/* Quality Control Highlight Area */}
          <div className="mt-24 bg-slate-900 rounded-[2.5rem] p-8 md:p-16 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 blur-[100px] rounded-full"></div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h4 className="text-3xl font-bold text-white mb-6 leading-tight">
                  Our Responsible <br /> Quality Assurance
                </h4>
                <p className="text-slate-400 mb-10 leading-relaxed">
                  We don’t just sell charcoal; we provide consistency. Every batch of 
                  <strong> Bumi Charcoal</strong> undergoes rigorous internal inspection before 
                  it reaches the container.
                </p>
                
                <div className="space-y-6">
                  {qcProtocols.map((qc, i) => (
                    <div key={i} className="flex gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/10">
                      <div className="shrink-0 w-10 h-10 bg-amber-600/20 rounded-lg flex items-center justify-center text-amber-500">
                        {qc.icon}
                      </div>
                      <div>
                        <h5 className="text-white font-bold text-sm mb-1">{qc.title}</h5>
                        <p className="text-slate-500 text-xs leading-relaxed">{qc.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
  
              <div className="relative group">
                <div className="absolute -inset-2 bg-gradient-to-r from-amber-500 to-amber-700 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
                <div className="relative bg-slate-800 rounded-2xl p-4 overflow-hidden shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800" 
                    alt="Quality Inspection Process" 
                    className="rounded-xl opacity-80 group-hover:opacity-100 transition-opacity"
                  />
                  <div className="absolute bottom-8 left-8 right-8 bg-slate-900/90 backdrop-blur-md p-6 rounded-xl border border-white/10">
                    <p className="text-white text-xs italic leading-relaxed">
                      "Transparency is our core value. We invite buyers to perform independent inspections or video calls during the production process."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }