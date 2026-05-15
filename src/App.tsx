/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HeroSection } from './components/sections/HeroSection';
import { ObjectivesSection } from './components/sections/ObjectivesSection';
import { PlatformsSection } from './components/sections/PlatformsSection';
import { MvpSection } from './components/sections/MvpSection';
import { SpecsAndRisksSection } from './components/sections/SpecsAndRisksSection';
import { InvestmentSection } from './components/sections/InvestmentSection';
import { ConclusionFaqSection } from './components/sections/ConclusionFaqSection';

export default function App() {
  return (
    <main className="min-h-screen bg-[#F7F7F7] text-gray-900 selection:bg-indigo-100 selection:text-indigo-900">
      {/* Navigation */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-[#F7F7F7]/95  border-b border-gray-200 py-4">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="font-heading font-bold text-lg tracking-tight">
            Análise<span className="text-indigo-600">.IA</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-gray-500">
            <a href="#objetivo" className="hover:text-gray-900 transition-colors">Objetivo</a>
            <a href="#plataformas" className="hover:text-gray-900 transition-colors">Plataformas Prontas</a>
            <a href="#mvp" className="hover:text-gray-900 transition-colors">MVP Próprio</a>
            <a href="#investimento" className="hover:text-gray-900 transition-colors">Investimento</a>
            <a href="#faq" className="hover:text-gray-900 transition-colors">FAQ</a>
          </div>
        </div>
      </nav>

      {/* Sections */}
      <HeroSection />
      <ObjectivesSection />
      <PlatformsSection />
      <MvpSection />
      <SpecsAndRisksSection />
      <InvestmentSection />
      <ConclusionFaqSection />
      
      {/* Footer */}
      <footer className="py-12 text-center border-t border-gray-200 text-gray-500 text-sm pb-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <p>© {new Date().getFullYear()} Análise Estratégica. Todos os direitos reservados.</p>
        </div>
      </footer>
    </main>
  );
}

