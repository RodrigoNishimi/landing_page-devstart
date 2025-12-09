import { motion } from "framer-motion";
import { Zap, TrendingUp, Code2 } from "lucide-react";
import { CodeBackground } from "@/components/ui/CodeBackground";

export const HeroSection = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-20">
      <CodeBackground />

      <div className="container relative z-10 px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column: Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 border border-orange-500/30 bg-orange-500/10">
              <Zap className="w-4 h-4 text-orange-500" />
              <span className="text-sm font-medium text-orange-200">
                Oportunidade de Investimento
              </span>
            </div>

            <h1 className="font-display text-4xl md:text-6xl font-bold leading-tight mb-6 text-white">
              A Revolução no<br />
              <span className="text-gradient">Mercado de TI.</span>
            </h1>

            <p className="text-lg text-gray-400 max-w-xl mb-10">
              Não perca tempo gerenciando freelancers ou gastando fortunas em grandes consultorias. Nós montamos <span className="text-gray-200 font-medium">squads de alta performance </span> com os melhores estudantes, gerenciados por nós e focados no seu resultado.
            </p>

            <div className="flex flex-col sm:flex-row items-start gap-4">
              <button onClick={() => scrollToSection("contato")} className="btn-primary">
                <span className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Garantir Alocação
                </span>
              </button>

              <button onClick={() => scrollToSection("pitch-deck")} className="px-6 py-3 rounded-lg border border-gray-600 text-gray-300 font-semibold hover:border-orange-500 hover:text-orange-500 transition-all duration-300">
                Acessar Pitch Deck
              </button>
            </div>
          </motion.div>

          {/* Right Column: Code Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
             {/* Floating Icon */}
             <div className="absolute -top-6 -right-6 z-20 bg-orange-500 p-3 rounded-full shadow-lg shadow-orange-500/20 animate-bounce">
                <Zap className="w-6 h-6 text-white" />
             </div>

             <div className="card card-glow p-6 bg-gray-900/80 border-gray-800">
                <div className="flex items-center gap-2 mb-4 border-b border-gray-800 pb-4">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="text-xs text-gray-500 font-mono ml-2">investment_logic.ts</span>
                </div>

                <pre className="font-mono text-sm text-gray-300 leading-relaxed">
                  <code>
                    <span className="text-purple-400">const</span> <span className="text-yellow-300">ROI</span> = {'{'}
                    {'\n'}  <span className="text-blue-400">target</span>: <span className="text-green-400">"High Growth"</span>,
                    {'\n'}  <span className="text-blue-400">sector</span>: <span className="text-green-400">"EdTech"</span>,
                    {'\n'}  <span className="text-blue-400">impact</span>: <span className="text-orange-400">true</span>,
                    {'\n'}  <span className="text-blue-400">status</span>: <span className="text-green-400">"Open 🚀"</span>
                    {'\n'}{'}'};
                  </code>
                </pre>
             </div>

             {/* Floating badge */}
             <div className="absolute -bottom-4 -left-4 bg-blue-600/20 backdrop-blur-md border border-blue-500/30 p-3 rounded-lg">
                <Code2 className="w-6 h-6 text-blue-400" />
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
