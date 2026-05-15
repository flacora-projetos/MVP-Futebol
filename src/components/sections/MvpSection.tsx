import { MonitorPlay, Cpu, Code2, LineChart, ShieldAlert, Upload, MousePointerClick, Edit3, Crosshair, Scissors, CheckSquare, Download } from 'lucide-react';
import { Section, SectionHeader } from '../layout/Section';
import { motion } from 'motion/react';

export function MvpSection() {
  return (
    <Section id="mvp" darker>
      {/* SEÇÃO 08 — Parte 2: MVP próprio com IA local */}
      <div className="relative rounded-3xl overflow-hidden mb-32 border border-indigo-600/20 shadow-[0_0_50px_-12px_rgba(57,217,138,0.2)]">
        <div className="absolute inset-0">
          <img 
            src="https://lh3.googleusercontent.com/d/1xi5yn25tYv5m4yMve1PMWFVLzyLfPS-e=w1200" 
            alt="08-mvp-proprio-ia-local.jpg" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#F7F7F7]/90 " />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(57,217,138,0.15),transparent_50%)]" />
        </div>
        
        <div className="relative z-10 p-12 md:p-24 max-w-4xl mx-auto text-center">
          <span className="text-indigo-600 font-semibold tracking-wider uppercase text-sm mb-6 block">Parte 2</span>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900 tracking-tight">MVP Próprio com IA Local</h2>
          <p className="text-xl md:text-2xl text-indigo-600/90 font-medium mb-8">
            Uma solução personalizada, com processamento local e baixo custo operacional inicial.
          </p>
          <p className="text-lg text-gray-500 leading-relaxed max-w-3xl mx-auto">
            O MVP próprio propõe uma aplicação local para processar vídeos de partidas, selecionar atletas, rastrear aparições e gerar clipes individuais de forma semiautomática. A ideia não é substituir plataformas globais no primeiro momento, mas criar uma ferramenta viável para validar o modelo de negócio com mais controle, flexibilidade e menor dependência recorrente.
          </p>
        </div>
      </div>

      {/* SEÇÃO 09 — Visão geral do MVP */}
      <div className="mb-32">
        <SectionHeader title="Visão geral do MVP" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-lg text-gray-500 leading-relaxed">
            <p>O MVP será uma aplicação local com interface web amigável, rodando diretamente na máquina do cliente. O processamento será feito no próprio computador, reduzindo a necessidade inicial de APIs pagas ou infraestrutura em nuvem.</p>
            <p>A estrutura também deve ser preparada para futuras evoluções, como melhoria de tracking, relatórios, painel de atletas e integração com armazenamento externo.</p>
            
            <div className="pt-6 grid gap-4">
              {[
                "Aplicação local com interface web.",
                "Processamento direto na máquina do cliente.",
                "Sem dependência obrigatória de APIs pagas ou cloud no início.",
                "Fluxo preparado para evoluções futuras.",
                "Controle maior sobre dados, interface e processo."
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-center bg-white p-4 rounded-xl border border-gray-200">
                  <div className="w-2 h-2 rounded-full bg-indigo-500" />
                  <span className="text-gray-900 text-base">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden aspect-video border border-gray-200 p-0 flex flex-col justify-center items-center text-center shadow-[0_4px_20px_rgba(0,0,0,0.03)] bg-[#F7F7F7]">
             <img src="https://lh3.googleusercontent.com/d/1bmMlIHHkwP-ApNZXE0J0tok2o-9zQhgf=w1200" alt="09-visao-geral-mvp.jpg" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      {/* SEÇÃO 10 — Fluxo do sistema */}
      <div className="mb-32">
        <SectionHeader 
          title="Fluxo do sistema" 
          subtitle="O fluxo do MVP deve ser simples o suficiente para uso operacional, mas estruturado para permitir automação progressiva."
        />
        
        <div className="relative mt-16">
          {/* Desktop horizontal line */}
          <div className="hidden lg:block absolute top-[44px] left-8 right-8 h-1 bg-gray-100" />
          
          <div className="grid grid-cols-1 lg:grid-cols-7 gap-6 lg:gap-4 relative z-10">
            {WorkflowSteps.map((step, i) => (
              <div key={i} className="flex lg:flex-col items-center gap-6 lg:gap-4 text-left lg:text-center group">
                <div className="w-24 h-24 lg:w-20 lg:h-20 shrink-0 rounded-2xl bg-white border border-gray-200 flex items-center justify-center relative overflow-hidden group-hover:border-indigo-600/50 transition-colors">
                  <div className="absolute inset-0 bg-indigo-600/5 translate-y-full group-hover:translate-y-0 transition-transform" />
                  <step.icon className="w-8 h-8 text-gray-900 relative z-10" />
                </div>
                <div>
                  <span className="text-indigo-600 text-sm font-bold mb-1 block">Etapa {i + 1}</span>
                  <p className="text-gray-900 font-medium text-sm lg:text-xs xl:text-sm">{step.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SEÇÃO 11 — Tecnologias utilizadas */}
      <div className="mb-32 relative">
        <div className="absolute -inset-x-24 -inset-y-32 bg-[#F7F7F7] border-y border-gray-200" />
        <div className="relative z-10 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <SectionHeader title="Tecnologias utilizadas" />
            <p className="text-xl text-gray-500 mb-12 max-w-2xl">O MVP pode ser construído com tecnologias modernas, acessíveis e adequadas para um protótipo funcional com processamento local.</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <TechCard title="React" desc="Interface web" />
              <TechCard title="Python + FastAPI" desc="Backend local" />
              <TechCard title="YOLOv8" desc="Detecção de jogadores" />
              <TechCard title="ByteTrack" desc="Rastreamento (tracking)" />
              <TechCard title="FFmpeg" desc="Cortes e renderização" />
              <TechCard title="SQLite" desc="Armazenamento local" />
            </div>
          </div>
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-gray-200 shadow-sm aspect-[4/5]">
             <img src="https://lh3.googleusercontent.com/d/1lzi1BvF0bkQffyWM7wk8-j5QvWEWZv8j=w1000" alt="Tecnologias utilizadas" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      {/* SEÇÃO 12 — Estatísticas possíveis no MVP */}
      <div className="mb-32 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <SectionHeader title="Estatísticas possíveis no MVP" />
          <p className="text-lg text-gray-500 leading-relaxed mb-8">
            Além dos clipes individuais, o MVP pode gerar estatísticas simples e úteis a partir das aparições detectadas do atleta ao longo do vídeo.
          </p>
          <ul className="space-y-4 mb-8">
            <StatItem text="Quantidade de aparições do atleta." />
            <StatItem text="Tempo total em vídeo." />
            <StatItem text="Maior sequência contínua." />
            <StatItem text="Quantidade de clipes gerados." />
            <StatItem text="Distribuição das aparições ao longo da partida." />
          </ul>
          <div className="p-4 rounded-lg bg-indigo-600/10 border border-indigo-600/20 text-indigo-600/90 text-sm">
            <strong>Observação importante:</strong> Essas estatísticas devem ser tratadas como métricas operacionais iniciais, não como análise tática avançada completa.
          </div>
        </div>
        <div className="relative rounded-2xl overflow-hidden border border-gray-200 bg-[#F7F7F7] shadow-[0_4px_20px_rgba(0,0,0,0.03)] aspect-[4/3] flex flex-col">
           <img src="https://lh3.googleusercontent.com/d/1o9Zzl92fz4kZFr96pEGz6CORZv8gXBCN=w1200" alt="Dashboard do Atleta" className="w-full h-full object-cover" />
        </div>
      </div>

      {/* SEÇÃO 13 — Limitações das estatísticas no futebol */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center p-8 md:p-12 rounded-3xl bg-amber-border/10 border border-orange-500/20 relative overflow-hidden ">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <ShieldAlert className="w-64 h-64 text-orange-500" />
        </div>
        
        <div className="relative z-10">
          <h2 className="text-3xl font-bold text-orange-500 mb-6">Limitações das estatísticas no futebol</h2>
          <p className="text-gray-800 text-lg mb-8 leading-relaxed">
            Algumas estatísticas avançadas são difíceis de validar automaticamente no MVP, principalmente porque o futebol envolve contexto, posicionamento, bola fora do enquadramento e interpretação humana.
          </p>
          
          <div className="grid sm:grid-cols-1 gap-4">
            <LimitationItem text="Assistências, dribles e chutes são difíceis de validar automaticamente." />
            <LimitationItem text="A bola frequentemente desaparece do enquadramento." />
            <LimitationItem text="O contexto tático influencia interpretações." />
            <LimitationItem text="Estatísticas avançadas devem ser tratadas como experimentais." />
          </div>
        </div>
        <div className="relative z-10 rounded-2xl overflow-hidden border border-orange-500/20 shadow-sm aspect-video">
           <img src="https://lh3.googleusercontent.com/d/1Q2fvEheAn4Ib4gWkE4xKoAl6ZU0RaZ0h=w1200" alt="Limitações das estatísticas no futebol" className="w-full h-full object-cover" />
        </div>
      </div>
    </Section>
  );
}

const WorkflowSteps = [
  { icon: Upload, title: "Upload do vídeo da partida" },
  { icon: MousePointerClick, title: "Seleção do atleta" },
  { icon: Edit3, title: "Marcação manual inicial" },
  { icon: Crosshair, title: "Rastreamento automático (IA)" },
  { icon: Scissors, title: "Geração automática de clipes" },
  { icon: CheckSquare, title: "Revisão dos momentos" },
  { icon: Download, title: "Exportação do vídeo final" }
];

function TechCard({ title, desc }: { title: string, desc: string }) {
  return (
    <div className="p-6 bg-white0 border border-gray-200 rounded-2xl hover:bg-white transition-colors">
      <Code2 className="w-8 h-8 text-indigo-500 mb-4" />
      <h4 className="text-xl font-bold text-gray-900 mb-2">{title}</h4>
      <p className="text-sm text-gray-500">{desc}</p>
    </div>
  )
}

function StatItem({ text }: { text: string }) {
  return (
    <li className="flex items-center gap-3">
      <div className="w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center shrink-0">
        <div className="w-2 h-2 rounded-full bg-indigo-600" />
      </div>
      <span className="text-gray-900">{text}</span>
    </li>
  )
}

function LimitationItem({ text }: { text: string }) {
  return (
    <div className="flex gap-4 bg-[#F7F7F7]/40 p-4 rounded-xl border border-orange-500/10">
      <ShieldAlert className="w-6 h-6 text-orange-500 shrink-0" />
      <p className="text-gray-900/80">{text}</p>
    </div>
  )
}
