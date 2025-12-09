import { motion } from "framer-motion";
import { Mail, ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export const CTASection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero" />

      <div className="container px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center glass-card rounded-3xl p-12 shadow-glow"
        >
          <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-primary flex items-center justify-center">
            <Zap className="w-8 h-8 text-primary-foreground" />
          </div>

          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Garanta Sua Posição no{" "}
            <span className="text-gradient">Early Stage</span>
          </h2>

          <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
            Estamos abrindo nossa rodada de captação. Conecte-se com os founders e tenha acesso exclusivo ao Data Room.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="bg-gradient-primary text-primary-foreground font-semibold px-8 py-6 text-lg hover:opacity-90 transition-opacity"
            >
              <Mail className="w-5 h-5 mr-2" />
              Agendar Reunião com Founders
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>

          <p className="text-muted-foreground text-sm mt-6">
            contato@devstart.com.br
          </p>
        </motion.div>
      </div>
    </section>
  );
};
