import { Phone, FileText, Rocket, Wrench, TrendingUp } from 'lucide-react';
import Section from './Section';
import Button from './Button';

export default function HowItWorks() {
  const steps = [
    {
      icon: Phone,
      number: '01',
      title: 'Discovery Call',
      description: 'Understand your business needs and goals through a comprehensive consultation'
    },
    {
      icon: FileText,
      number: '02',
      title: 'Custom Strategy',
      description: 'Design a tailored AI automation roadmap aligned with your objectives'
    },
    {
      icon: Rocket,
      number: '03',
      title: 'Implementation',
      description: 'Deploy and integrate solutions seamlessly into your existing infrastructure'
    },
    {
      icon: Wrench,
      number: '04',
      title: 'Optimization',
      description: 'Continuous improvement and support to maximize your ROI'
    },
    {
      icon: TrendingUp,
      number: '05',
      title: 'Scale & Grow',
      description: 'Expand automation across your organization as you see results'
    }
  ];

  return (
    <Section className="bg-[#0F1419]">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Our Process
        </h2>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          A proven methodology to transform your business operations
        </p>
      </div>

      <div className="relative">
        <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-500 via-purple-600 to-cyan-500 transform -translate-y-1/2"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 relative z-10">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="relative mb-6">
                <div className="w-24 h-24 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(0,217,255,0.4)] hover:scale-110 transition-transform duration-300">
                  <step.icon className="text-white" size={36} />
                </div>
                <div className="absolute -top-2 -right-2 w-10 h-10 bg-[#1A1F2E] border-2 border-cyan-500 rounded-full flex items-center justify-center">
                  <span className="text-cyan-500 font-bold text-sm">{step.number}</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{step.title}</h3>
              <p className="text-gray-400">{step.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="text-center mt-16">
        <Button
          href="https://cal.com/awaisaluven/15min"
          target="_blank"
          rel="noopener noreferrer"
          variant="primary"
          className="text-lg px-8 py-4"
        >
          Start Your Journey
        </Button>
      </div>
    </Section>
  );
}
