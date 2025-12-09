import { motion } from "framer-motion";
import { Sparkles, Target, Users2, Filter, Brain } from "lucide-react";

const differentials = [
  {
    icon: Target,
    title: "Project-First Approach",
    description: "Pivotamos o modelo de contratação: o cliente compra o entregável, não as horas. Risco transferido e mitigado pela plataforma.",
  },
  {
    icon: Brain,
    title: "Data-Driven Curation",
    description: "Substituímos o recrutamento subjetivo por análise de dados. Avaliamos potencial latente vs. currículo estático.",
  },
  {
    icon: Filter,
    title: "Blue Ocean Strategy",
    description: "Atuamos em um nicho negligenciado (Low-End Market) onde grandes players não conseguem competir por custo.",
  },
  {
    icon: Users2,
    title: "High-Fidelity Matching",
    description: "Correlação multivariada de skills para formação de Squads com alta coesão e produtividade desde o Day 1.",
  },
];

export const DifferentialsSection = () => {
  return (
    <section className="py-24 relative">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-accent/20 text-accent text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4 inline mr-2" />
            Vantagem Competitiva
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Nosso <span className="text-gradient">Moat Tecnológico</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Construímos barreiras de entrada baseadas em efeitos de rede e dados proprietários de performance.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {differentials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card rounded-2xl p-6 shadow-card hover:shadow-glow transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <item.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="font-display text-lg font-bold mb-3">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
