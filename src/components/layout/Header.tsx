import { motion } from "framer-motion";
import { Zap } from "lucide-react";

export const Header = () => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 py-4"
    >
      <div className="container px-4">
        <div className="flex items-center justify-between glass-card rounded-full px-6 py-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center">
              <Zap className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-xl">
              Dev<span className="text-primary">Start</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#pitch-deck" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Vídeos
            </a>
            <a href="#problema" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              O Problema
            </a>
            <a href="#solucao" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Solução
            </a>
            <a href="#diferenciais" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Diferenciais
            </a>
            <a href="#contato" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Contato
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground px-3 py-1 rounded-full border border-border">
              Para Investidores
            </span>
          </div>
        </div>
      </div>
    </motion.header>
  );
};
