import { Star } from 'lucide-react';
import Section from './Section';
import Card from './Card';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'CTO',
      company: 'TechVision Inc.',
      content: 'Aluven AI transformed our operations completely. We reduced manual processes by 75% and saw ROI within 3 months. Their team is exceptional.',
      rating: 5
    },
    {
      name: 'Michael Rodriguez',
      role: 'VP of Operations',
      company: 'GlobalLogistics Pro',
      content: 'The custom AI solutions they built for us are outstanding. Our supply chain efficiency improved by 60%, and customer satisfaction is at an all-time high.',
      rating: 5
    },
    {
      name: 'Emily Thompson',
      role: 'CEO',
      company: 'FinanceFirst Capital',
      content: 'Working with Aluven AI has been game-changing. Their expertise in enterprise automation is unmatched, and the results speak for themselves.',
      rating: 5
    }
  ];

  return (
    <Section id="testimonials" className="bg-[#0F1419]">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          What Our Clients Say
        </h2>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Trusted by industry leaders worldwide
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <Card key={index} hover={false} className="relative">
            <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-full flex items-center justify-center text-2xl font-bold text-white">
              "
            </div>
            <div className="flex gap-1 mb-4">
              {[...Array(testimonial.rating)].map((_, i) => (
                <Star key={i} className="text-yellow-400 fill-yellow-400" size={20} />
              ))}
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              {testimonial.content}
            </p>
            <div className="border-t border-[#2A2F3F] pt-4">
              <p className="text-white font-semibold">{testimonial.name}</p>
              <p className="text-gray-400 text-sm">
                {testimonial.role} at {testimonial.company}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
