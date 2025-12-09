import { useState } from "react";
import { Play } from "lucide-react";

interface VideoPlaceholderProps {
  title: string;
  description: string;
  youtubeId?: string; // ID do vídeo do YouTube (ex: dQw4w9WgXcQ)
  videoSrc?: string;  // Caso queira usar um arquivo .mp4 local
}

export const VideoPlaceholder = ({ 
  title, 
  description, 
  youtubeId, 
  videoSrc 
}: VideoPlaceholderProps) => {
  const [isPlaying, setIsPlaying] = useState(false);

  // Função para lidar com o clique
  const handlePlay = () => {
    setIsPlaying(true);
  };

  // Se o vídeo estiver tocando, renderiza o player
  if (isPlaying) {
    return (
      <div className="relative aspect-video w-full rounded-xl overflow-hidden glass-card shadow-card animate-in fade-in duration-500">
        {youtubeId ? (
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : videoSrc ? (
          <video 
            className="w-full h-full object-cover" 
            controls 
            autoPlay 
            src={videoSrc}
          />
        ) : (
          <div className="flex items-center justify-center h-full bg-black text-white">
            Vídeo não encontrado
          </div>
        )}
      </div>
    );
  }

  // Renderização original (Capa/Placeholder)
  return (
    <div 
      onClick={handlePlay}
      className="group relative aspect-video w-full rounded-xl overflow-hidden glass-card shadow-card cursor-pointer transition-all duration-300 hover:shadow-glow hover:border-primary/50"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-secondary to-background flex flex-col items-center justify-center gap-4">
        <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors duration-300">
          <Play className="w-8 h-8 text-primary fill-primary" />
        </div>
        <div className="text-center px-6">
          <h4 className="font-display font-semibold text-lg text-foreground">{title}</h4>
          <p className="text-muted-foreground text-sm mt-1">{description}</p>
        </div>
      </div>
      <div className="absolute inset-0 border-2 border-dashed border-border/50 rounded-xl pointer-events-none" />
    </div>
  );
};