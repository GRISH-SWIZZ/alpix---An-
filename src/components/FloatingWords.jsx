import { motion } from 'framer-motion';

const words = ['breathe', 'gentle', 'calm', 'you matter', 'slow down', 'listen', 'peace', 'safe'];

export default function FloatingWords() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {words.map((word, index) => (
        <motion.div
          key={index}
          className="absolute text-gray-200/30 font-heading font-light text-lg md:text-2xl"
          initial={{
            opacity: 0,
            y: typeof window !== 'undefined' ? window.innerHeight + 50 : 0,
            x: (index % 5) * 200 - 200,
          }}
          animate={{
            opacity: [0, 0.4, 0],
            y: -100,
          }}
          transition={{
            duration: 8 + index * 0.5,
            repeat: Infinity,
            delay: index * 1,
            ease: 'easeIn',
          }}
        >
          {word}
        </motion.div>
      ))}
    </div>
  );
}
