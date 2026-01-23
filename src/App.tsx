import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ExportWorkflow from './components/ExportWorkflow'; 
import PackagingLogistics from './components/PackagingLogistics'; 
import FAQ from './components/FAQ'; 
import ContactRFQ from './components/ContactRFQ'; 
import Footer from './components/Footer';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  return (
    <div className="min-h-screen bg-white selection:bg-amber-100 selection:text-amber-900">
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <main>
        {/* Sekarang Hero juga berfungsi sebagai 'About' singkat */}
        <section id="home">
          <Hero />
        </section>

        {/* Alur Ekspor & Quality Control */}
        <section id="facilities">
          <ExportWorkflow />
        </section>

        {/* Logistik & Kapasitas FCL */}
        <section id="packaging">
          <PackagingLogistics />
        </section>

        {/* Tanya Jawab Operasional */}
        <section id="faq">
          <FAQ />
        </section>

        {/* Titik Konversi Utama (RFQ) */}
        <section id="contact">
          <ContactRFQ />
        </section>
      </main>

      <Footer setActiveSection={setActiveSection} />
    </div>
  );
}

export default App;