import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductCatalog from './components/ProductCatalog'; // Import komponen katalog baru
import ExportWorkflow from './components/ExportWorkflow'; 
import PackagingLogistics from './components/PackagingLogistics'; 
import FAQ from './components/FAQ'; 
import ContactRFQ from './components/ContactRFQ'; 
import Footer from './components/Footer';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  return (
    <div className="min-h-screen bg-white selection:bg-amber-100 selection:text-amber-900">
      {/* Navigation Bar */}
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <main>
        {/* 1. Hero: First Impression & Quick Company Bio */}
        <section id="home">
          <Hero />
        </section>

        {/* 2. Product Catalog: Menampilkan Shisha, Hexa, Finger, & BBQ */}
        <section id="brand">
          <ProductCatalog />
        </section>

        {/* 3. Operational: Quality Control & Alur Ekspor */}
        <section id="facilities">
          <ExportWorkflow />
        </section>

        {/* 4. Logistics: Detail Kemasan & Syarat 1 FCL */}
        <section id="packaging">
          <PackagingLogistics />
        </section>

        {/* 5. Support: Menjawab Keraguan Buyer */}
        <section id="faq">
          <FAQ />
        </section>

        {/* 6. Conversion: Form RFQ Resmi */}
        <section id="contact">
          <ContactRFQ />
        </section>
      </main>

      {/* Footer dengan Quick Links */}
      <Footer setActiveSection={setActiveSection} />
    </div>
  );
}

export default App;