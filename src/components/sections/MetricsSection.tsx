import { motion } from "framer-motion";
import { BarChart3, Users, Building, Rocket, TrendingUp } from "lucide-react";
import { StatCard } from "@/components/ui/StatCard";

const metrics = [
  { icon: Users, value: "1.5k+", label: "Talent Pool (Waitlist)" },
  { icon: Building, value: "6M+", label: "SAM (Serviceable Market)" },
  { icon: Rocket, value: "R$ 200B", label: "TAM (Total Addressable Market)" },
  { icon: TrendingUp, value: "15%", label: "CAGR (Growth Rate)" },
];

export const MetricsSection = () => {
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
            <BarChart3 className="w-4 h-4 inline mr-2" />
            Market Size
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Validação de Mercado & <span className="text-gradient">TAM</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Endereçamos um mercado gigantesco com uma solução de cauda longa (Long Tail) altamente escalável.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {metrics.map((metric, index) => (
            <StatCard
              key={index}
              icon={metric.icon}
              value={metric.value}
              label={metric.label}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
