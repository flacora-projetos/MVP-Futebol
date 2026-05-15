import { ArrowRight, Box, HelpCircle } from 'lucide-react';
import { Section, SectionHeader } from '../layout/Section';

export function ConclusionFaqSection() {
  return (
    <>
      <Section id="conclusao" className="border-t border-gray-200">
        {/* SEÇÃO 17 — Conclusão estratégica */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-40">
          <div>
            <SectionHeader 
              title="Conclusão estratégica" 
              label="Decisão"
            />
            <div className="space-y-6 text-lg text-gray-500 leading-relaxed mb-10">
              <p>
                As plataformas prontas oferecem praticidade imediata, estrutura profissional e recursos já consolidados. São excelentes referências de mercado.
              </p>
              <p>
                O MVP próprio, por outro lado, oferece maior flexibilidade, menor dependência recorrente e controle sobre o fluxo operacional. Ele é o caminho mais interessante para validar o modelo de negócio com investimento inicial controlado.
              </p>
              <p>
                A recomendação é iniciar pelo MVP próprio como fase de validação, mantendo as plataformas existentes como referência de qualidade, recursos e posicionamento de mercado.
              </p>
              
              <div className="p-6 bg-indigo-600/10 border-l-4 border-indigo-600 rounded-r-xl mt-8">
                <p className="text-xl font-medium text-indigo-600 leading-snug">
                  "O melhor caminho é começar pequeno, validar rápido e evoluir com base no uso real."
                </p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 mt-12">
              <a 
                href="#investment-section" 
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-indigo-500 text-white font-semibold rounded-lg hover:opacity-90 transition-opacity"
              >
                Validar MVP próprio
                <ArrowRight className="w-5 h-5" />
              </a>
              <a 
                href="#plataformas" 
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white border border-gray-200 text-gray-900 font-medium rounded-lg hover:bg-gray-100 transition-colors"
              >
                Rever plataformas existentes
              </a>
            </div>
          </div>
          
          <div className="relative rounded-3xl overflow-hidden aspect-[4/5] lg:aspect-auto lg:h-[600px] border border-gray-200 group">
             <img 
               src="https://lh3.googleusercontent.com/d/1KCZbA0_Uo3XC27AtmuTmnU45wlLQHpHd=w1200" 
               alt="17-conclusao-estrategica.jpg" 
               className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
             />
             <div className="absolute inset-0 bg-[#F7F7F7]/60 mix-blend-normal opacity-10" />
             <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-[#F7F7F7] to-transparent pt-32">
                <div className="flex items-center gap-4 text-gray-900 p-4 bg-white/80  rounded-2xl border border-gray-200 shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
                   <div className="bg-indigo-600 p-3 rounded-xl"><Box className="w-6 h-6 text-white" /></div>
                   <div>
                     <div className="text-sm text-gray-500">Recomendação final</div>
                     <div className="font-semibold text-lg">MVP Próprio para iniciar</div>
                   </div>
                </div>
             </div>
          </div>
        </div>

        {/* SEÇÃO 18 — FAQ */}
        <div id="faq" className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <HelpCircle className="w-12 h-12 text-indigo-500 mx-auto mb-6 opacity-80" />
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Perguntas frequentes</h2>
          </div>
          
          <div className="space-y-4">
            <FaqItem 
              q="O MVP substitui totalmente plataformas como Hudl, Trace ou Veo?" 
              a="Não. O MVP é uma primeira versão própria para validar o fluxo principal: selecionar atleta, rastrear aparições, gerar clipes e exportar vídeos individuais." 
            />
            <FaqItem 
              q="A IA identifica o jogador perfeitamente em qualquer vídeo?" 
              a="Não. A qualidade da filmagem, o enquadramento, a distância e a movimentação dos atletas influenciam diretamente o resultado." 
            />
            <FaqItem 
              q="Precisa de internet para processar os vídeos?" 
              a="A proposta inicial considera processamento local, reduzindo dependência obrigatória de cloud ou APIs pagas." 
            />
            <FaqItem 
              q="Dá para gerar estatísticas avançadas automaticamente?" 
              a="No MVP, o foco deve estar em estatísticas simples e confiáveis. Métricas avançadas como dribles, assistências e chutes devem ser consideradas experimentais." 
            />
            <FaqItem 
              q="O sistema pode evoluir depois?" 
              a="Sim. A estrutura pode ser preparada para evoluções como painel de atletas, relatórios, melhoria de tracking, histórico de vídeos e integrações externas." 
            />
          </div>
        </div>
      </Section>
    </>
  );
}

function FaqItem({ q, a }: { q: string, a: string }) {
  return (
    <div className="p-6 md:p-8 rounded-2xl bg-white border border-gray-200 hover:border-gray-200 transition-colors">
      <h4 className="text-xl font-semibold text-gray-900 mb-4 pr-8">{q}</h4>
      <p className="text-gray-500 leading-relaxed">{a}</p>
    </div>
  )
}
