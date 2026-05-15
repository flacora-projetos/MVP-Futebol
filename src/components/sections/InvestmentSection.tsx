import { CheckCircle2 } from 'lucide-react';
import { Section, SectionHeader } from '../layout/Section';

export function InvestmentSection() {
  return (
    <Section id="investimento" darker>
      <div className="max-w-5xl mx-auto text-center" id="investment-section">
        <SectionHeader 
          title="Investimento" 
          subtitle="O desenvolvimento do MVP próprio está estimado em:"
        />
        
        <div className="mt-12 w-full aspect-video md:aspect-[3/1] rounded-3xl overflow-hidden border border-gray-200 shadow-sm"><img src="https://lh3.googleusercontent.com/d/1NjrH7UwbMVZBEzJ4BBLxhL0pJPKUen_p=w1600" alt="Investimentos" className="w-full h-full object-cover" /></div><div className="mt-6 bg-[#F7F7F7] rounded-3xl p-1 md:p-1 border border-gray-200 shadow-[0_4px_20px_rgba(0,0,0,0.03)] relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 to-indigo-500/10" />
          
          <div className="relative z-10 flex flex-col md:flex-row">
             {/* Left: Price */}
             <div className="w-full md:w-1/2 p-12 md:p-16 flex flex-col justify-center items-center border-b md:border-b-0 md:border-r border-gray-200 bg-[#F7F7F7]/50  rounded-t-3xl md:rounded-l-3xl md:rounded-tr-none">
                <span className="text-gray-500 text-lg uppercase tracking-wider font-semibold mb-4">Investimento Único</span>
                <div className="text-6xl md:text-7xl font-bold text-gray-900 mb-6 tracking-tight">
                  <span className="text-3xl text-gray-500 align-top mr-2 leading-loose">R$</span>
                  3.000<span className="text-3xl text-gray-500">,00</span>
                </div>
                <p className="text-indigo-600/80 bg-indigo-600/10 px-4 py-2 rounded-full text-sm font-medium">Validar modelo sem custo recorrente inicial</p>
             </div>

             {/* Right: Value Props */}
             <div className="w-full md:w-1/2 p-12 lg:p-16 text-left flex flex-col justify-center bg-white/30  rounded-b-3xl md:rounded-r-3xl md:rounded-bl-none">
                <p className="text-gray-500 mb-8 leading-relaxed">
                  Esse investimento contempla uma primeira versão funcional para validar o fluxo de upload, seleção do atleta, rastreamento, geração de clipes, revisão e exportação do vídeo final.
                </p>
                <div className="space-y-4">
                  <ValueItem text="Baixo custo operacional inicial." />
                  <ValueItem text="Processamento local reduz dependência de cloud." />
                  <ValueItem text="Estrutura preparada para futuras evoluções." />
                  <ValueItem text="Maior controle sobre interface, fluxo e dados." />
                </div>
             </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

function ValueItem({ text }: { text: string }) {
  return (
    <div className="flex gap-3 items-center">
      <CheckCircle2 className="w-5 h-5 text-indigo-600 shrink-0" />
      <span className="text-gray-900">{text}</span>
    </div>
  )
}
