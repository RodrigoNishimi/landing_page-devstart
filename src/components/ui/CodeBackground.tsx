import { motion } from "framer-motion";

const codeSnippets = [
  { text: "fn()", x: "5%", y: "10%", delay: 0 },
  { text: "</>", x: "85%", y: "15%", delay: 0.5 },
  { text: "{ }", x: "10%", y: "45%", delay: 1 },
  { text: "=>", x: "90%", y: "50%", delay: 1.5 },
  { text: "??", x: "15%", y: "75%", delay: 2 },
  { text: "$", x: "80%", y: "80%", delay: 2.5 },
  { text: "//", x: "50%", y: "5%", delay: 0.8 },
  { text: "&&", x: "75%", y: "35%", delay: 1.2 },
];

export const CodeBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {codeSnippets.map((snippet, index) => (
        <motion.span
          key={index}
          className="absolute font-mono text-muted-foreground/20 text-lg select-none"
          style={{ left: snippet.x, top: snippet.y }}
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: [0.1, 0.3, 0.1],
            y: [0, -10, 0]
          }}
          transition={{
            duration: 4,
            delay: snippet.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          {snippet.text}
        </motion.span>
      ))}
    </div>
  );
};
