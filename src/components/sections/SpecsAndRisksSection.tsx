import { Cpu, HardDrive, Monitor, Layers, AlertOctagon, CheckCircle2 } from 'lucide-react';
import { Section, SectionHeader } from '../layout/Section';

export function SpecsAndRisksSection() {
  return (
    <Section id="requisitos">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start mb-32">
        {/* SEÇÃO 14 — Requisitos recomendados */}
        <div>
          <SectionHeader title="Requisitos recomendados" />
          <p className="text-lg text-gray-500 leading-relaxed mb-8">
            Como o processamento será feito localmente, o ideal é utilizar uma máquina com bom desempenho, especialmente para lidar com vídeos longos e detecção de jogadores.
          </p>
          
          <div className="grid gap-4">
            <ReqItem icon={<Monitor className="w-5 h-5 text-indigo-500" />} title="OS" text="Windows 10 ou 11" />
            <ReqItem icon={<Cpu className="w-5 h-5 text-indigo-500" />} title="Processador" text="Intel i7 ou Ryzen 7" />
            <ReqItem icon={<Layers className="w-5 h-5 text-indigo-500" />} title="Memória RAM" text="32 GB de RAM" />
            <ReqItem icon={<HardDrive className="w-5 h-5 text-indigo-500" />} title="Armazenamento" text="SSD com espaço livre" />
            <ReqItem icon={<Cpu className="w-5 h-5 text-indigo-600" />} title="GPU" text="NVIDIA RTX 2060 ou superior" />
          </div>
        </div>

        <div className="relative rounded-2xl overflow-hidden aspect-[4/3] border border-gray-200 group mt-8 lg:mt-0">
          <img 
            src="https://lh3.googleusercontent.com/d/1uB0c5EHfFDBzsNbBd1Rvza3yCHGWlli9=w1200" 
            alt="14-requisitos-recomendados.jpg" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#F7F7F7] via-white/50 to-transparent" />
        </div>
      </div>

      {/* SEÇÃO 15 — Riscos e limitações do projeto */}
      <div className="pt-20 border-t border-gray-200" id="riscos">
        <div className="max-w-4xl">
          <SectionHeader title="Riscos e limitações do projeto" />
          <p className="text-xl text-gray-500 leading-relaxed mb-6">
            O MVP deve ser tratado como uma primeira versão funcional para validação, não como uma solução perfeita em todos os cenários. A qualidade do vídeo, a distância da câmera e a clareza da imagem influenciam diretamente o resultado.
          </p>
          <div className="p-6 mb-12 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 leading-relaxed">
             <strong>Aviso importante:</strong> Por se tratar de um projeto experimental e de inovação — algo customizado que ainda não existe no mercado de forma aberta — os resultados práticos podem ser inicialmente insatisfatórios na detecção automática. Recomendamos avaliar detalhadamente as plataformas prontas (como Hudl, Veo, Trace, etc) já consolidadas no mercado antes de decidir pelo investimento de tempo e dinheiro no MVP próprio.
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Riscos */}
          <div className="flex flex-col gap-6"><div className="w-full aspect-video rounded-2xl overflow-hidden border border-gray-200 shadow-sm"><img src="https://lh3.googleusercontent.com/d/19zrr8HYX4VBiv0t5UH-A0MW6bYifB2ob=w1200" alt="Riscos" className="w-full h-full object-cover" /></div><div className="bg-white0 p-8 rounded-2xl border border-gray-200">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3 text-gray-900">
              <AlertOctagon className="w-6 h-6 text-orange-500" />
              Riscos mapeados
            </h3>
            <ul className="space-y-6">
              <RiskItem text="A IA não substitui totalmente a revisão humana." />
              <RiskItem text="Filmagens ruins reduzem significativamente os resultados." />
              <RiskItem text="Jogadores pequenos no quadro dificultam o reconhecimento." />
              <RiskItem text="O sistema não garante identificação perfeita em todos os cenários." />
            </ul></div></div>

          {/* Mitigação */}
          <div className="bg-indigo-600/5 p-8 rounded-2xl border border-indigo-600/20">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3 text-indigo-600">
              <CheckCircle2 className="w-6 h-6" />
              Como mitigar
            </h3>
            <ul className="space-y-6">
               {[
                 "Usar filmagens com boa resolução (1080p ou 4K).",
                 "Padronizar a posição e estabilizar a câmera.",
                 "Fazer a marcação inicial manual correta do atleta.",
                 "Revisar rapidamente os clipes antes da exportação final."
               ].map((item, i) => (
                 <li key={i} className="flex gap-4 items-start">
                   <div className="w-6 h-6 rounded-full bg-indigo-600/20 flex items-center justify-center shrink-0 mt-0.5">
                     <div className="w-2 h-2 rounded-full bg-indigo-600" />
                   </div>
                   <span className="text-indigo-600/90">{item}</span>
                 </li>
               ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}

function ReqItem({ icon, title, text }: { icon: React.ReactNode, title: string, text: string }) {
  return (
    <div className="flex items-center justify-between p-4 bg-white0 rounded-xl border border-gray-200">
      <div className="flex items-center gap-4">
        <div className="p-2 bg-[#F7F7F7] rounded-lg border border-gray-200">{icon}</div>
        <span className="text-gray-500 font-medium">{title}</span>
      </div>
      <span className="text-gray-900 font-semibold text-right">{text}</span>
    </div>
  )
}

function RiskItem({ text }: { text: string }) {
  return (
    <li className="flex gap-4 items-start">
      <div className="mt-1">
        <AlertOctagon className="w-5 h-5 text-orange-500/70" />
      </div>
      <span className="text-gray-500">{text}</span>
    </li>
  )
}
