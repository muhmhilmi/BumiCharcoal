import { useState, useEffect } from 'react';
import { Menu, X, FileText } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function Header({ activeSection, setActiveSection }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    setIsMobileMenuOpen(false);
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

  // Menu yang lebih ringkas dan fokus pada alur B2B
  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'brand', label: 'Products & Specs' }, // Fokus pada spek teknis
    { id: 'facilities', label: 'Quality & Process' }, // Gabungan fasilitas & QC
    { id: 'faq', label: 'FAQ' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-slate-900/95 backdrop-blur-md shadow-xl py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo Section */}
          <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => scrollToSection('home')}>
            <div className="w-10 h-10 bg-amber-600 rounded-lg flex items-center justify-center shadow-lg group-hover:bg-amber-500 transition-colors">
              <span className="text-white font-bold text-lg">BC</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-white font-bold text-base leading-tight tracking-wide">BUMI CHARCOAL</h1>
              <p className="text-amber-500 text-[10px] font-semibold tracking-[0.2em] uppercase">Export Quality</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`text-sm font-medium transition-all hover:text-amber-400 ${
                  activeSection === item.id ? 'text-amber-400' : 'text-gray-300'
                }`}
              >
                {item.label}
              </button>
            ))}
            
            {/* Primary CTA: Request Quote */}
            <button
              onClick={() => scrollToSection('contact')}
              className="flex items-center space-x-2 bg-amber-600 hover:bg-amber-500 text-white px-5 py-2.5 rounded-full text-sm font-bold transition-all shadow-lg active:scale-95"
            >
              <FileText size={16} />
              <span>REQUEST QUOTE</span>
            </button>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-slate-900 border-t border-slate-800 shadow-2xl animate-in slide-in-from-top duration-300">
          <nav className="px-4 py-6 space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`block w-full text-left px-4 py-3 text-base font-medium transition-colors rounded-xl ${
                  activeSection === item.id
                    ? 'bg-amber-600/10 text-amber-400'
                    : 'text-gray-300 hover:bg-slate-800'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => scrollToSection('contact')}
              className="w-full mt-4 bg-amber-600 text-white py-4 rounded-xl font-bold flex items-center justify-center space-x-2"
            >
              <FileText size={20} />
              <span>REQUEST QUOTE</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}