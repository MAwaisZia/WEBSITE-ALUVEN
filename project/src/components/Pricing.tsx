import { Check, Sparkles } from 'lucide-react';
import Section from './Section';
import Card from './Card';
import Button from './Button';

export default function Pricing() {
  const plans = [
    {
      name: 'Starter',
      price: 'Book a meeting',
      description: 'Essential automation for small teams',
      features: [
        'Up to 5 automated workflows',
        'Basic AI integrations',
        'Email support',
        '1 user license',
        'Monthly reporting'
      ],
      highlighted: false
    },
    {
      name: 'Professional',
      price: 'Book a meeting',
      description: 'Advanced AI solutions for growing businesses',
      features: [
        'Unlimited automated workflows',
        'Custom AI model training',
        'Priority 24/7 support',
        'Up to 25 user licenses',
        'Real-time analytics',
        'Dedicated account manager'
      ],
      highlighted: true
    },
    {
      name: 'Enterprise',
      price: 'Custom pricing',
      description: 'Full-scale transformation for large organizations',
      features: [
        'Everything in Professional',
        'White-glove onboarding',
        'Custom integrations',
        'Unlimited user licenses',
        'SLA guarantees',
        'Strategic consulting'
      ],
      highlighted: false
    }
  ];

  return (
    <Section id="pricing" className="bg-[#1A1F2E]">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Choose Your Plan
        </h2>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Flexible pricing options designed to scale with your business
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, index) => (
          <div key={index} className="relative">
            {plan.highlighted && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                <div className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                  <Sparkles size={14} />
                  Most Popular
                </div>
              </div>
            )}
            <Card
              hover={false}
              className={`h-full flex flex-col ${
                plan.highlighted
                  ? 'border-cyan-500/50 shadow-[0_0_30px_rgba(0,217,255,0.2)] scale-105'
                  : ''
              }`}
            >
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="text-3xl font-bold text-cyan-500 mb-2">
                  {plan.price}
                </div>
                <p className="text-gray-400">{plan.description}</p>
              </div>

              <ul className="space-y-4 mb-8 flex-grow">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-300">
                    <Check className="text-cyan-500 flex-shrink-0 mt-0.5" size={20} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                href="https://cal.com/awaisaluven/15min"
                target="_blank"
                rel="noopener noreferrer"
                variant={plan.highlighted ? 'primary' : 'outline'}
                className="w-full"
              >
                Get Started
              </Button>
            </Card>
          </div>
        ))}
      </div>
    </Section>
  );
}
