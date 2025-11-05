import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import Section from './Section';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'What is AI automation?',
      answer: 'AI automation uses artificial intelligence to streamline and optimize business processes, reducing manual work and improving efficiency. Our solutions learn from your operations and continuously improve over time.'
    },
    {
      question: 'How long does implementation take?',
      answer: 'Implementation timelines vary based on complexity, but most projects are deployed within 4-8 weeks. We work closely with your team to ensure a smooth transition with minimal disruption.'
    },
    {
      question: 'Do you offer custom solutions?',
      answer: 'Absolutely! Every business is unique, and we specialize in creating tailored AI automation solutions that address your specific challenges and goals.'
    },
    {
      question: 'What kind of support do you provide?',
      answer: 'We offer comprehensive support including onboarding, training, 24/7 technical assistance, and ongoing optimization. Enterprise clients receive dedicated account managers.'
    },
    {
      question: 'Can I integrate with my existing tools?',
      answer: 'Yes! Our solutions are designed to seamlessly integrate with your existing tech stack, including CRMs, ERPs, and other business software.'
    },
    {
      question: 'What ROI can I expect?',
      answer: 'Most clients see ROI within 3-6 months, with typical efficiency gains of 40-70%. Results vary based on implementation scope and industry.'
    },
    {
      question: 'Is training provided?',
      answer: 'Yes! We provide comprehensive training for your team, including hands-on workshops, documentation, and ongoing learning resources.'
    },
    {
      question: 'How secure is my data?',
      answer: 'Security is our top priority. We use enterprise-grade encryption, comply with industry standards (SOC 2, GDPR), and implement rigorous security protocols.'
    }
  ];

  return (
    <Section className="bg-[#0F1419]">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Frequently Asked Questions
        </h2>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Everything you need to know about our AI automation solutions
        </p>
      </div>

      <div className="max-w-4xl mx-auto space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-[#1A1F2E] border border-[#2A2F3F] rounded-xl overflow-hidden transition-all duration-300 hover:border-cyan-500/50"
          >
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full flex items-center justify-between p-6 text-left"
            >
              <span className="text-lg font-semibold text-white pr-8">
                {faq.question}
              </span>
              <div className="flex-shrink-0">
                {openIndex === index ? (
                  <Minus className="text-cyan-500 transition-transform duration-300" size={24} />
                ) : (
                  <Plus className="text-cyan-500 transition-transform duration-300" size={24} />
                )}
              </div>
            </button>
            <div
              className={`transition-all duration-300 overflow-hidden ${
                openIndex === index ? 'max-h-96' : 'max-h-0'
              }`}
            >
              <div className="px-6 pb-6 text-gray-400 leading-relaxed">
                {faq.answer}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
