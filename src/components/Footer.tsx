import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook, Globe } from 'lucide-react';

interface FooterProps {
  setActiveSection: (section: string) => void;
}

export default function Footer({ setActiveSection }: FooterProps) {
  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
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

  // Disesuaikan dengan komponen yang sudah kita buat
  const quickLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Company' },
    { id: 'brand', label: 'Products & Specs' },
    { id: 'facilities', label: 'Quality Control' }
  ];

  const resources = [
    { id: 'packaging', label: 'Logistics & MOQ' },
    { id: 'faq', label: 'Common Questions' },
    { id: 'contact', label: 'Request Quotation' }
  ];

  return (
    <footer className="bg-slate-950 text-white border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Identity */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-amber-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">BC</span>
              </div>
              <div>
                <h3 className="text-white font-bold text-lg leading-tight uppercase tracking-wider">Bumi Charcoal</h3>
                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Part of PT Bumi Perkasa Nanjaya</p>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Premium Indonesian coconut shell charcoal manufacturer. 
              We empower global businesses with high-calorie, transparently sourced briquettes.
            </p>
            <div className="flex gap-3">
              {[Linkedin, Instagram, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 bg-white/5 rounded-lg flex items-center justify-center hover:bg-amber-600 transition-all hover:-translate-y-1">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-amber-500 mb-6">Navigation</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-slate-400 hover:text-white text-sm transition-colors flex items-center group"
                  >
                    <span className="w-0 group-hover:w-4 transition-all duration-300 h-px bg-amber-500 mr-0 group-hover:mr-2"></span>
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Resources */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-amber-500 mb-6">Business</h4>
            <ul className="space-y-3">
              {resources.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-slate-400 hover:text-white text-sm transition-colors flex items-center group"
                  >
                    <span className="w-0 group-hover:w-4 transition-all duration-300 h-px bg-amber-500 mr-0 group-hover:mr-2"></span>
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-amber-500 mb-6">Global Sales</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-amber-500 shrink-0 mt-1" size={16} />
                <span className="text-slate-400 text-sm">Jakarta Office & Cirebon Factory,<br />Indonesia</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-amber-500 shrink-0" size={16} />
                <span className="text-slate-400 text-sm">sales@bumicharcoal.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Globe className="text-amber-500 shrink-0" size={16} />
                <span className="text-slate-400 text-sm">www.bumicharcoal.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-xs">
              © 2026 PT Bumi Perkasa Nanjaya. All rights reserved.
            </p>
            <div className="flex gap-6">
              {['Terms of Trade', 'Privacy Policy', 'Export Docs'].map((item) => (
                <a key={item} href="#" className="text-slate-500 hover:text-amber-500 text-xs transition-colors">
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}