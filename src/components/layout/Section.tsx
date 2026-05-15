import { ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface SectionProps {
  id?: string;
  className?: string;
  children: ReactNode;
  darker?: boolean;
}

export function Section({ id, className, children, darker = false }: SectionProps) {
  return (
    <section 
      id={id} 
      className={cn(
        "py-20 md:py-32 px-6 md:px-12 lg:px-24 w-full relative", 
        darker ? "bg-white" : "bg-transparent",
        className
      )}
    >
      <div className="max-w-7xl mx-auto xl:max-w-screen-2xl">
        {children}
      </div>
    </section>
  );
}

export function SectionHeader({ title, subtitle, label }: { title: string, subtitle?: string, label?: string }) {
  return (
    <div className="mb-16 md:mb-24 max-w-3xl">
      {label && <span className="text-indigo-600 font-semibold tracking-wider uppercase text-sm mb-4 block">{label}</span>}
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-gray-900">{title}</h2>
      {subtitle && <p className="text-xl md:text-2xl text-gray-500 leading-relaxed font-light">{subtitle}</p>}
    </div>
  );
}
