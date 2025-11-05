import { Workflow, Cpu, BarChart3, Clock } from 'lucide-react';
import Section from './Section';
import Button from './Button';

export default function Features() {
  const features = [
    {
      icon: Workflow,
      title: 'Intelligent Workflow Automation',
      description: 'Streamline operations with AI-powered automation that learns and adapts to your business processes',
      benefits: [
        'Reduce manual tasks by 80%',
        'Eliminate human error',
        'Process optimization in real-time',
        'Smart decision-making capabilities'
      ],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop'
    },
    {
      icon: Cpu,
      title: 'Custom AI Solutions',
      description: 'Tailored artificial intelligence solutions designed specifically for your unique business needs and industry requirements',
      benefits: [
        'Bespoke model training',
        'Industry-specific algorithms',
        'Seamless legacy system integration',
        'Future-proof architecture'
      ],
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop'
    },
    {
      icon: BarChart3,
      title: 'Real-Time Analytics',
      description: 'Data-driven insights for better decisions with comprehensive analytics and predictive modeling',
      benefits: [
        'Live performance dashboards',
        'Predictive analytics',
        'Custom reporting tools',
        'Actionable intelligence'
      ],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop'
    },
    {
      icon: Clock,
      title: '24/7 Automation',
      description: 'Work never stops with intelligent systems that operate around the clock, ensuring continuous productivity',
      benefits: [
        'Always-on operations',
        'Global time zone coverage',
        'Automatic error handling',
        'Continuous improvement'
      ],
      image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&h=600&fit=crop'
    }
  ];

  return (
    <Section id="features" className="bg-[#1A1F2E]">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Powerful Features for Enterprise Success
        </h2>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Everything you need to transform your business operations
        </p>
      </div>

      <div className="space-y-32">
        {features.map((feature, index) => (
          <div
            key={index}
            className={`flex flex-col ${
              index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
            } gap-12 items-center`}
          >
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-cyan-500/20 to-purple-600/20 rounded-xl">
                <feature.icon className="text-cyan-500" size={32} />
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-white">
                {feature.title}
              </h3>
              <p className="text-lg text-gray-400">
                {feature.description}
              </p>
              <ul className="space-y-3">
                {feature.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-center text-gray-300">
                    <span className="w-2 h-2 bg-cyan-500 rounded-full mr-3"></span>
                    {benefit}
                  </li>
                ))}
              </ul>
              <Button
                href="https://cal.com/awaisaluven/15min"
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
              >
                Learn More
              </Button>
            </div>

            <div className="flex-1">
              <div className="relative rounded-2xl overflow-hidden border border-[#2A2F3F] shadow-2xl hover:shadow-[0_0_40px_rgba(0,217,255,0.3)] transition-all duration-500">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 to-purple-600/10"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
