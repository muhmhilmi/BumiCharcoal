import { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: "Can I request a product sample before placing an FCL order?",
    answer: "Yes, we provide free product samples (up to 2kg) for quality evaluation. However, as per our company policy, the international shipping cost must be covered by the buyer. We can use your preferred courier (DHL/FedEx) or provide a shipping quote."
  },
  {
    question: "What is the standard lead time for a 20ft container production?",
    answer: "For standard specifications, production usually takes 14-21 days after the down payment is confirmed. For OEM orders with custom packaging, lead time may extend by an additional 7-10 days for printing and packaging preparation."
  },
  {
    question: "What payment terms do you accept?",
    answer: "We primarily accept Telegraphic Transfer (T/T). Our standard term is a 50% Down Payment to start production, with the remaining 50% balance paid against the Bill of Lading (B/L) and other shipping documents."
  },
  {
    question: "What export documents do you provide?",
    answer: "Every shipment is accompanied by a complete set of export documents, including the Bill of Lading (B/L), Commercial Invoice, Packing List, Certificate of Analysis (COA), and Material Safety Data Sheet (MSDS). Additional documents like COO (Form A/E) can be provided upon request."
  },
  {
    question: "Is it possible to visit the production facility?",
    answer: "Absolutely. We encourage transparency. You can visit our facility in Indonesia with prior notice, or we can arrange a live video call to show you the ongoing production and quality control process of your specific batch."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 text-amber-600 rounded-2xl mb-6">
            <HelpCircle size={32} />
          </div>
          <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-slate-500">
            Quick answers to the most common inquiries regarding our export process and product standards.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`border rounded-2xl transition-all duration-300 ${
                openIndex === index ? 'border-amber-500 shadow-md' : 'border-slate-200'
              }`}
            >
              <button
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className={`font-bold text-lg ${openIndex === index ? 'text-amber-600' : 'text-slate-800'}`}>
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <ChevronUp className="text-amber-500 shrink-0" size={24} />
                ) : (
                  <ChevronDown className="text-slate-400 shrink-0" size={24} />
                )}
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="p-6 pt-0 text-slate-600 leading-relaxed border-t border-slate-50">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Closing Trust Note */}
        <div className="mt-16 p-8 bg-slate-50 rounded-3xl border border-dashed border-slate-300 text-center">
          <p className="text-slate-600 text-sm italic">
            "Still have specific technical questions? Our engineering and export team are ready to provide detailed answers for your unique business needs."
          </p>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="mt-4 text-amber-600 font-bold hover:underline"
          >
            Contact Sales Team →
          </button>
        </div>
      </div>
    </section>
  );
}