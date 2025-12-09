import { motion } from "framer-motion";
import { Building2, GraduationCap, AlertTriangle } from "lucide-react";

export const ProblemSection = () => {
  return (
    <section className="py-24 relative">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-destructive/20 text-destructive text-sm font-medium mb-4">
            <AlertTriangle className="w-4 h-4 inline mr-2" />
            Market Failure
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Um Gap de{" "}
            <span className="text-gradient">R$ 200 Bilhões</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            O modelo tradicional de contratação é ineficiente e não escalável.
            Identificamos uma falha sistêmica bilateral que trava o crescimento do setor.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-card rounded-2xl p-8 shadow-card"
          >
            <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center mb-6">
              <Building2 className="w-7 h-7 text-primary" />
            </div>
            <h3 className="font-display text-xl font-bold mb-4">Para as PMEs (Demanda)</h3>
            <ul className="space-y-4 text-muted-foreground">
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-destructive mt-2 flex-shrink-0" />
                <span>Software Houses: <strong className="text-foreground">Overhead e CAC inviáveis</strong> para projetos de entrada.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-destructive mt-2 flex-shrink-0" />
                <span>Freelancers: Alta <strong className="text-foreground">Assimetria de Informação</strong> e risco de execução.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-destructive mt-2 flex-shrink-0" />
                <span>Fricção na contratação gera <strong className="text-foreground">Custo de Oportunidade</strong> elevado.</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="glass-card rounded-2xl p-8 shadow-card"
          >
            <div className="w-14 h-14 rounded-xl bg-accent/20 flex items-center justify-center mb-6">
              <GraduationCap className="w-7 h-7 text-accent" />
            </div>
            <h3 className="font-display text-xl font-bold mb-4">Para os Talentos (Oferta)</h3>
            <ul className="space-y-4 text-muted-foreground">
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-destructive mt-2 flex-shrink-0" />
                <span>Paradoxo do Cold Start: <strong className="text-foreground">Sem experiência = Sem acesso</strong>.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-destructive mt-2 flex-shrink-0" />
                <span>Barreira de entrada artificial por falta de <strong className="text-foreground">Validação Técnica</strong>.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-destructive mt-2 flex-shrink-0" />
                <span>Desperdício massivo de <strong className="text-foreground">Capital Humano</strong> qualificado.</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
