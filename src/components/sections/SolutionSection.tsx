import { motion } from "framer-motion";
import { Lightbulb, FileText, Cpu, Users, Code2, CheckCircle2 } from "lucide-react";

const steps = [
  {
    icon: FileText,
    title: "Input de Demanda Estruturada",
    description: "Interface intuitiva para captura de requisitos, eliminando a necessidade de especificação técnica complexa por parte do cliente.",
  },
  {
    icon: Cpu,
    title: "Classificação via NLP",
    description: "Engine de IA analisa a complexidade, stack tecnológica e escopo, categorizando o projeto automaticamente.",
  },
  {
    icon: Users,
    title: "Matchmaking Algorítmico",
    description: "Alocação dinâmica de Squads baseada em hard skills, soft skills e compatibilidade preditiva.",
  },
  {
    icon: Code2,
    title: "Pipeline Gerenciado",
    description: "Metodologia ágil embarcada na plataforma garante entregas contínuas e controle de qualidade automatizado.",
  },
  {
    icon: CheckCircle2,
    title: "Validação & Feedback Loop",
    description: "Entrega do ativo digital e retroalimentação do algoritmo de reputação dos talentos.",
  },
];

export const SolutionSection = () => {
  return (
    <section className="py-24 relative bg-secondary/30">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium mb-4">
            <Lightbulb className="w-4 h-4 inline mr-2" />
            A Tecnologia
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Nossa Engine de <span className="text-gradient">Alocação</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Uma arquitetura escalável que automatiza a curadoria, gestão e entrega de projetos de software, reduzindo o custo operacional marginal a zero.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start gap-6 mb-8 last:mb-0"
            >
              <div className="relative">
                <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow">
                  <step.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                {index < steps.length - 1 && (
                  <div className="absolute left-1/2 top-14 w-0.5 h-16 bg-gradient-to-b from-primary/50 to-transparent -translate-x-1/2" />
                )}
              </div>
              <div className="flex-1 pt-2">
                <h3 className="font-display text-lg font-bold mb-2">
                  <span className="text-primary mr-2">{String(index + 1).padStart(2, '0')}.</span>
                  {step.title}
                </h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
