import { ArrowRight } from 'lucide-react';
import Section from './Section';
import Button from './Button';

export default function FinalCTA() {
  return (
    <Section id="contact" className="bg-gradient-to-br from-[#0F1419] via-[#1A1F2E] to-[#0F1419] relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
          Ready to Transform Your Business?
        </h2>
        <p className="text-xl md:text-2xl text-gray-300 mb-12">
          Book a free consultation with our AI automation experts and discover how we can help you achieve your goals
        </p>
        <Button
          href="https://cal.com/awaisaluven/15min"
          target="_blank"
          rel="noopener noreferrer"
          variant="primary"
          className="text-lg px-10 py-5 inline-flex items-center gap-2"
        >
          Schedule Your Call
          <ArrowRight size={20} />
        </Button>
        <p className="text-gray-400 mt-6">
          No commitment required • Free 30-minute consultation • Expert guidance
        </p>
      </div>
    </Section>
  );
}
