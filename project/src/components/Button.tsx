import { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  href?: string;
  target?: string;
  rel?: string;
}

export default function Button({
  children,
  variant = 'primary',
  href,
  target,
  rel,
  className = '',
  ...props
}: ButtonProps) {
  const baseStyles = "px-6 py-3 rounded-lg font-semibold transition-all duration-300 inline-block text-center";

  const variants = {
    primary: "bg-cyan-500 hover:bg-cyan-600 text-white hover:shadow-[0_0_20px_rgba(0,217,255,0.5)] hover:scale-105",
    secondary: "bg-purple-600 hover:bg-purple-700 text-white hover:shadow-[0_0_20px_rgba(124,58,237,0.5)] hover:scale-105",
    outline: "border-2 border-cyan-500 text-cyan-500 hover:bg-cyan-500 hover:text-white hover:shadow-[0_0_20px_rgba(0,217,255,0.3)]"
  };

  const combinedClassName = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className={combinedClassName}
      >
        {children}
      </a>
    );
  }

  return (
    <button className={combinedClassName} {...props}>
      {children}
    </button>
  );
}
