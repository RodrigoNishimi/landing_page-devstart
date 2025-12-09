import { motion } from "framer-motion";
import { Video } from "lucide-react";
import { VideoPlaceholder } from "@/components/ui/VideoPlaceholder";

export const VideosSection = () => {
  return (
    <section className="py-24 relative bg-secondary/30">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          {/* ... (cabeçalho permanece igual) ... */}
          <span className="inline-block px-4 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium mb-4">
            <Video className="w-4 h-4 inline mr-2" />
            Vídeos
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Veja a <span className="text-gradient">Dev Start</span> em ação
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Assista nossa demonstração do MVP e conheça mais sobre nossa visão
            para o futuro da tecnologia brasileira.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            {/* Exemplo 1: Usando um ID do YouTube */}
            <VideoPlaceholder
              title="Pitch da Empresa"
              description="Conheça nossa visão e modelo de negócio"
              youtubeId="zj1WLA7vLWU" 
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
             {/* Exemplo 2: Usando outro YouTube ou arquivo local */}
            <VideoPlaceholder
              title="Demonstração do MVP"
              description="Veja como funciona a plataforma na prática"
              youtubeId="esMJniA8MzU"
              // Ou use: videoSrc="/videos/pitch.mp4" (se o arquivo estiver na pasta public)
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};