import { DollarSign, Heart, ShoppingCart, Factory, Laptop, Megaphone } from 'lucide-react';
import Section from './Section';
import Card from './Card';

export default function UseCases() {
  const industries = [
    {
      icon: DollarSign,
      name: 'Finance',
      description: 'Automate trading, risk assessment, and compliance processes with AI-powered solutions'
    },
    {
      icon: Heart,
      name: 'Healthcare',
      description: 'Streamline patient management, diagnostics, and administrative workflows'
    },
    {
      icon: ShoppingCart,
      name: 'E-commerce',
      description: 'Optimize inventory, personalize customer experiences, and automate fulfillment'
    },
    {
      icon: Factory,
      name: 'Manufacturing',
      description: 'Enhance production efficiency, quality control, and supply chain management'
    },
    {
      icon: Laptop,
      name: 'SaaS',
      description: 'Scale customer support, automate onboarding, and improve user engagement'
    },
    {
      icon: Megaphone,
      name: 'Marketing',
      description: 'Automate campaigns, analyze performance, and personalize content at scale'
    }
  ];

  return (
    <Section className="bg-[#1A1F2E]">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Industries We Serve
        </h2>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Delivering specialized AI automation across diverse sectors
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {industries.map((industry, index) => (
          <Card key={index} className="group cursor-pointer">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-cyan-500/20 to-purple-600/20 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300">
              <industry.icon className="text-cyan-500" size={32} />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-3 group-hover:text-cyan-500 transition-colors duration-300">
              {industry.name}
            </h3>
            <p className="text-gray-400">{industry.description}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
