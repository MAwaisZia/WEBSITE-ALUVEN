import { Sparkles } from 'lucide-react';
import Button from './Button';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0F1419] via-[#1A1F2E] to-[#0F1419]">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 bg-[#1A1F2E] border border-cyan-500/30 rounded-full px-4 py-2 mb-8 animate-fade-in">
          <Sparkles className="text-cyan-500" size={20} />
          <span className="text-gray-300 text-sm">Transforming Enterprises with AI</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-slide-up">
          Enterprise AI Automation{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-purple-600">
            Refined
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto animate-slide-up" style={{ animationDelay: '0.2s' }}>
          Transform your business with intelligent automation solutions that deliver measurable results
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <Button
            href="https://cal.com/awaisaluven/15min"
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            className="text-lg px-8 py-4"
          >
            Book a Call
          </Button>
          <Button variant="outline" className="text-lg px-8 py-4">
            Watch Demo
          </Button>
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <div>
            <div className="text-4xl font-bold text-cyan-500 mb-2">500+</div>
            <div className="text-gray-400">Businesses Automated</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-cyan-500 mb-2">95%</div>
            <div className="text-gray-400">Client Satisfaction</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-cyan-500 mb-2">40%</div>
            <div className="text-gray-400">Cost Reduction</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-cyan-500 mb-2">24/7</div>
            <div className="text-gray-400">Automation Support</div>
          </div>
        </div>
      </div>
    </section>
  );
}
