import { ArrowRight, Box } from 'lucide-react';
import { motion } from 'motion/react';

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-24 pb-20 overflow-hidden" id="hero">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://lh3.googleusercontent.com/d/11R2eGXuYFXLBAdP9TcOTeGLLFdta5SCm=w1200" 
          alt="01-hero-comparativo-plataformas-mvp.jpg" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-transparent z-10" />
        <div className="absolute inset-0 bg-white/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="max-w-4xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-indigo-600/30 bg-indigo-600/10 mb-8 ">
              <Box className="w-4 h-4 text-indigo-700" />
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-700">Análise Estratégica 2026</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.1] text-gray-900">
              Plataformas Existentes <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-indigo-500">x MVP Próprio</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-6 max-w-3xl font-light">
              Comparativo estratégico para geração automática de vídeos individuais de atletas com IA.
            </p>
            
            <p className="text-base md:text-lg text-gray-600 mb-10 max-w-2xl leading-relaxed">
              Uma análise clara entre soluções prontas do mercado e o desenvolvimento de uma aplicação própria para selecionar atletas, rastrear jogadas e gerar vídeos individuais com menor dependência operacional.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#plataformas" 
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-indigo-500 text-white font-semibold rounded-lg hover:opacity-90 transition-opacity"
              >
                Ver comparativo
                <ArrowRight className="w-5 h-5" />
              </a>
              <a 
                href="#mvp" 
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white border border-gray-200 text-gray-900 font-medium rounded-lg hover:bg-gray-100 transition-colors "
              >
                Entender o MVP próprio
              </a>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Decorative subtle grid */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)]" pointer-events="none" />
    </section>
  );
}
