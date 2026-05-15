import { Video, Zap, DollarSign, Settings, ExternalLink, PlayCircle, Link2, ShieldAlert } from 'lucide-react';
import { Section, SectionHeader } from '../layout/Section';

export function PlatformsSection() {
  return (
    <Section id="plataformas">
      {/* SEÇÃO 03 — Parte 1: Plataformas existentes */}
      <div className="relative rounded-3xl overflow-hidden mb-32 border border-gray-200 shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
        <div className="absolute inset-0">
          <img 
            src="https://lh3.googleusercontent.com/d/11R2eGXuYFXLBAdP9TcOTeGLLFdta5SCm=w1200" 
            alt="03-parte-1-plataformas-existentes.jpg" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#F7F7F7]/95 " />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F7F7F7] via-white/90 to-transparent" />
        </div>
        
        <div className="relative z-10 p-12 md:p-20 max-w-4xl">
          <span className="text-indigo-500 font-semibold tracking-wider uppercase text-sm mb-4 block">Parte 1</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Plataformas Existentes</h2>
          <p className="text-xl md:text-2xl text-gray-800 font-light mb-8">
            Soluções prontas para captura, tracking e geração automática de vídeos esportivos.
          </p>
          <p className="text-lg text-gray-500/90 leading-relaxed max-w-2xl">
            Plataformas como Hudl, Trace Soccer e Veo já oferecem estruturas profissionais para gravação, análise e geração de vídeos esportivos. Elas reduzem complexidade técnica, mas também trazem dependência de assinatura, ecossistema fechado e menor liberdade de customização.
          </p>
        </div>
      </div>

      <div className="space-y-32">
        {/* SEÇÃO 04 — Hudl */}
        <PlatformCard 
          id="hudl"
          title="Hudl"
          copy="Hudl é uma plataforma consolidada no esporte, com foco em vídeo, análise tática, dados e suporte para equipes, clubes e organizações esportivas."
          website="https://www.hudl.com"
          videoUrl="https://www.youtube.com/@TrainingwithHudl"
          mainImage="https://lh3.googleusercontent.com/d/11R2eGXuYFXLBAdP9TcOTeGLLFdta5SCm=w1200"
          mainImageAlt="04-hudl-plataforma.jpg"
          thumbImage="https://lh3.googleusercontent.com/d/1YOytQm3u2Eerly4nStHdtLGJBMpRHFYo=w800"
          thumbAlt="04-hudl-video-thumbnail.jpg"
          videoLabel="Como funciona o Hudl"
          pros={[
            "Plataforma consolidada no mercado esportivo.",
            "Boa estrutura para clubes e análise tática.",
            "Ecossistema profissional para vídeo e dados."
          ]}
          cons={[
            "Pode envolver custos recorrentes elevados.",
            "Menor flexibilidade para customização do fluxo.",
            "Dependência da plataforma e do ecossistema Hudl."
          ]}
        />

        {/* SEÇÃO 05 — Trace Soccer */}
        <PlatformCard 
          id="trace-soccer"
          title="Trace Soccer"
          copy="Trace Soccer tem foco forte em futebol de base e experiência individual do atleta, com recursos voltados para gravação, análise e geração de vídeos personalizados."
          website="https://traceup.com/soccer"
          videoUrl="https://www.youtube.com/@Tracesoccer"
          mainImage="https://lh3.googleusercontent.com/d/1ae5XKgImEDJYd7L52WOu84UzmS-pxBLg=w1200"
          mainImageAlt="05-trace-soccer-plataforma.jpg"
          thumbImage="https://lh3.googleusercontent.com/d/1FSGS-XJNJiuFPXSs4_nlLFAV_Vg14QfN=w800"
          thumbAlt="05-trace-soccer-video-thumbnail.jpg"
          videoLabel="Como funciona o Trace Soccer"
          pros={[
            "Foco em futebol de base.",
            "Vídeos individuais automáticos.",
            "Boa experiência para atletas e famílias."
          ]}
          cons={[
            "Modelo baseado em assinatura.",
            "Dependência de plataforma proprietária.",
            "Menor controle sobre o fluxo técnico e operacional."
          ]}
          reverse
        />

        {/* SEÇÃO 06 — Veo */}
        <PlatformCard 
          id="veo"
          title="Veo"
          copy="Veo é conhecida por sua câmera inteligente para gravação automática de partidas, com tracking e recursos voltados para análise e compartilhamento de jogos."
          website="https://www.veo.co"
          videoUrl="https://www.youtube.com/@Veotechnologies"
          mainImage="https://lh3.googleusercontent.com/d/1i0AhQcm_yn2HqXeungPPqpj0cM2gwWW5=w1200"
          mainImageAlt="06-veo-plataforma.jpg"
          thumbImage="https://lh3.googleusercontent.com/d/1i0AhQcm_yn2HqXeungPPqpj0cM2gwWW5=w800"
          thumbAlt="06-veo-video-thumbnail.jpg"
          videoLabel="Como funciona a Veo"
          pros={[
            "Câmera inteligente com tracking automático.",
            "Muito utilizada em categorias de base e clubes.",
            "Boa qualidade de gravação e praticidade operacional."
          ]}
          cons={[
            "Necessidade de assinatura.",
            "Dependência do ecossistema Veo.",
            "Menor flexibilidade para criar um fluxo totalmente personalizado."
          ]}
        />
      </div>

      {/* SEÇÃO 07 — Resumo das plataformas */}
      <div className="mt-40 pt-20 border-t border-gray-200" id="resumo-plataformas">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <SectionHeader 
              title="Resumo das plataformas prontas" 
            />
            <div className="text-lg text-gray-500 leading-relaxed space-y-6">
              <p>As plataformas prontas oferecem praticidade, estrutura profissional e validação de mercado. Para quem quer começar rapidamente, elas podem ser uma boa referência.</p>
              <p>Por outro lado, o custo recorrente pode crescer conforme o volume de jogos, a flexibilidade tende a ser menor e a operação passa a depender de regras, planos e limitações de terceiros.</p>
            </div>
            <div className="mt-8 rounded-xl overflow-hidden border border-gray-200 aspect-video relative">
              <img 
                 src="https://lh3.googleusercontent.com/d/11R2eGXuYFXLBAdP9TcOTeGLLFdta5SCm=w1200" 
                 alt="07-resumo-das-plataformas.jpg" 
                 className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#F7F7F7]/40" />
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <SummaryCard 
                icon={<Zap className="w-8 h-8 text-indigo-500" />}
                title="Praticidade"
                text="Soluções prontas reduzem a complexidade inicial e aceleram o uso."
              />
              <SummaryCard 
                icon={<DollarSign className="w-8 h-8 text-orange-500" />}
                title="Custo recorrente"
                text="Assinaturas e planos podem pesar conforme a escala da operação."
              />
              <SummaryCard 
                icon={<Settings className="w-8 h-8 text-indigo-600" />}
                title="Menor customização"
                text="O fluxo segue as regras da plataforma, não necessariamente o processo ideal do negócio."
              />
              <SummaryCard 
                icon={<Link2 className="w-8 h-8 text-gray-500" />}
                title="Dependência externa"
                text="A operação fica vinculada a serviços, planos, integrações e disponibilidade de terceiros."
              />
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

function SummaryCard({ icon, title, text }: { icon: React.ReactNode, title: string, text: string }) {
  return (
    <div className="p-8 rounded-2xl bg-white0 border border-gray-200 hover:border-gray-200 transition-colors h-full">
      <div className="mb-6 bg-[#F7F7F7] w-14 h-14 rounded-xl flex items-center justify-center border border-gray-200">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-3 text-gray-900">{title}</h3>
      <p className="text-gray-500">{text}</p>
    </div>
  )
}

function PlatformCard({ 
  id, title, copy, website, videoUrl, mainImage, mainImageAlt, 
  thumbImage, thumbAlt, videoLabel, pros, cons, reverse = false 
}: any) {
  return (
    <div id={id} className={`flex flex-col lg:flex-row gap-12 lg:gap-20 items-center ${reverse ? 'lg:flex-row-reverse' : ''}`}>
      {/* Content Side */}
      <div className="w-full lg:w-1/2">
        <div className="flex items-center gap-4 mb-6">
          <h3 className="text-4xl md:text-5xl font-bold">{title}</h3>
          <a href={website} target="_blank" rel="noopener noreferrer" className="p-2 bg-white rounded-full hover:bg-gray-100 transition-colors text-gray-500 hover:text-gray-900" title="Site oficial">
            <ExternalLink className="w-5 h-5" />
          </a>
        </div>
        
        <p className="text-xl text-gray-900 mb-10 font-light leading-relaxed">
          {copy}
        </p>
        
        <div className="grid sm:grid-cols-2 gap-8 mb-10">
          <div>
            <h4 className="text-indigo-600 font-medium mb-4 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-indigo-600" />
              Pontos positivos
            </h4>
            <ul className="space-y-3">
              {pros.map((p: string, i: number) => (
                <li key={i} className="text-gray-500 text-sm leading-relaxed flex items-start gap-2">
                  <span className="mt-1.5 w-1 h-1 rounded-full bg-indigo-600/50 shrink-0" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-orange-500 font-medium mb-4 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-orange-500" />
              Limitações
            </h4>
            <ul className="space-y-3">
              {cons.map((c: string, i: number) => (
                <li key={i} className="text-gray-500 text-sm leading-relaxed flex items-start gap-2">
                   <span className="mt-1.5 w-1 h-1 rounded-full bg-orange-500/50 shrink-0" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
        
      </div>
      
      {/* Media Side */}
      <div className="w-full lg:w-1/2 space-y-6">
        <div className="relative rounded-2xl overflow-hidden border border-gray-200 aspect-[4/3] bg-white group">
          <img src={mainImage} alt={mainImageAlt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        </div>
        
        <a href={videoUrl} target="_blank" rel="noopener noreferrer" className="group block relative rounded-xl overflow-hidden border border-gray-200 aspect-video bg-[#F7F7F7] shadow-sm">
          <img src={thumbImage} alt={thumbAlt} className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity" />
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-[#F7F7F7]/40 group-hover:bg-[#F7F7F7]/20 transition-colors">
            <PlayCircle className="w-16 h-16 text-gray-900 mb-4 drop-shadow-lg scale-100 group-hover:scale-110 transition-transform" />
            <span className="text-gray-900 font-semibold text-lg bg-black/50 px-4 py-2 rounded-lg  border border-gray-200">{videoLabel}</span>
          </div>
        </a>
      </div>
    </div>
  );
}
