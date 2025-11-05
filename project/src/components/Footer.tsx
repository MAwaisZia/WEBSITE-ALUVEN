import { Linkedin, Twitter, Youtube } from 'lucide-react';
import Button from './Button';

export default function Footer() {
  const productLinks = [
    { name: 'Solutions', href: '#solutions' },
    { name: 'Features', href: '#features' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Case Studies', href: '#testimonials' }
  ];

  const companyLinks = [
    { name: 'About', href: '#' },
    { name: 'Blog', href: '#' },
    { name: 'Careers', href: '#' },
    { name: 'Contact', href: '#contact' }
  ];

  const legalLinks = [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
    { name: 'Cookie Policy', href: '#' }
  ];

  return (
    <footer className="bg-[#0F1419] border-t border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          <div className="lg:col-span-2">
            <div className="text-2xl font-bold text-white mb-4">
              Aluven <span className="text-cyan-500">AI</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-sm">
              Transforming enterprises with intelligent automation solutions that deliver measurable results.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-[#1A1F2E] border border-[#2A2F3F] rounded-lg flex items-center justify-center text-gray-400 hover:text-cyan-500 hover:border-cyan-500/50 transition-all duration-300"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#1A1F2E] border border-[#2A2F3F] rounded-lg flex items-center justify-center text-gray-400 hover:text-cyan-500 hover:border-cyan-500/50 transition-all duration-300"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#1A1F2E] border border-[#2A2F3F] rounded-lg flex items-center justify-center text-gray-400 hover:text-cyan-500 hover:border-cyan-500/50 transition-all duration-300"
              >
                <Youtube size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Product</h3>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-cyan-500 transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-cyan-500 transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-3 mb-6">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-cyan-500 transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <Button
              href="https://cal.com/awaisaluven/15min"
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              className="w-full"
            >
              Book a Call
            </Button>
          </div>
        </div>

        <div className="border-t border-[#2A2F3F] pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2025 Aluven AI. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-[#1A1F2E] border border-[#2A2F3F] rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors duration-300"
              />
              <button className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,217,255,0.5)]">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
