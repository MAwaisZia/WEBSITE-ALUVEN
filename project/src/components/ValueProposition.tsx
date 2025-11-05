import { Zap, Link2, TrendingUp, Headphones } from 'lucide-react';
import Section from './Section';
import Card from './Card';

export default function ValueProposition() {
  const features = [
    {
      icon: Zap,
      title: 'AI-Powered Efficiency',
      description: 'Automate repetitive tasks and boost productivity by up to 70% with intelligent AI workflows'
    },
    {
      icon: Link2,
      title: 'Seamless Integration',
      description: 'Connect with your existing tools and workflows without disrupting your current operations'
    },
    {
      icon: TrendingUp,
      title: 'Scalable Solutions',
      description: 'Grow your automation as your business expands with flexible, enterprise-grade infrastructure'
    },
    {
      icon: Headphones,
      title: 'Expert Support',
      description: 'Dedicated team of AI specialists to ensure your success every step of the way'
    }
  ];

  return (
    <Section id="solutions" className="bg-[#0F1419]">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Why Choose Aluven AI
        </h2>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Unlock unprecedented efficiency with enterprise-grade AI automation
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feature, index) => (
          <Card key={index} className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-cyan-500/20 to-purple-600/20 rounded-xl mb-4">
              <feature.icon className="text-cyan-500" size={32} />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
            <p className="text-gray-400">{feature.description}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
