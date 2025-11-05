import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className = '', hover = true }: CardProps) {
  const hoverStyles = hover
    ? "hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(0,217,255,0.2)] hover:border-cyan-500/50"
    : "";

  return (
    <div
      className={`bg-[#1A1F2E] border border-[#2A2F3F] rounded-xl p-6 transition-all duration-300 ${hoverStyles} ${className}`}
    >
      {children}
    </div>
  );
}
