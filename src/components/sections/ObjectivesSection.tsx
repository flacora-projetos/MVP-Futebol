import { CheckCircle2 } from 'lucide-react';
import { Section, SectionHeader } from '../layout/Section';
import { motion } from 'motion/react';

export function ObjectivesSection() {
  const points = [
    "Comparar plataformas consolidadas do mercado.",
    "Entender custos e limitações de cada caminho.",
    "Avaliar a viabilidade técnica de um MVP próprio.",
    "Reduzir trabalho manual na criação de vídeos individuais.",
    "Validar o modelo com investimento inicial controlado."
  ];

  return (
    <Section id="objetivo" darker className="overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <SectionHeader 
            title="Objetivo da proposta" 
            label="Visão Geral"
          />
          <div className="space-y-6 text-lg text-gray-500 leading-relaxed mb-10">
            <p>
              Esta proposta compara plataformas prontas do mercado com a criação de um MVP próprio para geração de vídeos individuais de atletas.
            </p>
            <p>
              O foco é avaliar custos, limitações, possibilidades técnicas e o melhor caminho para validar o modelo de negócio sem depender de processos manuais demorados.
            </p>
          </div>
          
          <div className="grid gap-4">
            {points.map((point, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start gap-4 p-4 rounded-xl bg-[#F7F7F7]/50 border border-gray-200 hover:border-gray-200 transition-colors"
              >
                <CheckCircle2 className="w-6 h-6 text-indigo-600 shrink-0 mt-0.5" />
                <span className="text-gray-900">{point}</span>
              </motion.div>
            ))}
          </div>
        </div>
        
        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500/20 to-indigo-600/20 blur-3xl opacity-50 rounded-full" />
          <div className="relative rounded-2xl overflow-hidden border border-gray-200 shadow-[0_4px_20px_rgba(0,0,0,0.03)] aspect-[4/3]">
            <img 
              src="https://lh3.googleusercontent.com/d/11R2eGXuYFXLBAdP9TcOTeGLLFdta5SCm=w1200" 
              alt="02-objetivo-da-proposta.jpg" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[#F7F7F7]/20 mix-blend-normal opacity-10" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#F7F7F7]/80 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </Section>
  );
}
