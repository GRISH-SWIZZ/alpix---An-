import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const quotes = [
  'You are stronger than you think.',
  'It\'s okay to not be okay, and that\'s okay.',
  'Take it one breath at a time.',
  'Your feelings are valid.',
  'You deserve kindness, especially from yourself.',
  'Progress, not perfection.',
  'You matter more than you know.',
  'Healing is not linear, and that\'s beautiful.',
  'Be gentle with yourself today.',
  'You are allowed to rest.',
  'Your story is not over yet.',
  'Vulnerability is strength.',
];

export default function QuoteGenerator() {
  const [currentQuote, setCurrentQuote] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const generateQuote = () => {
    setIsAnimating(true);
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    setTimeout(() => {
      setCurrentQuote(randomQuote);
      setIsAnimating(false);
    }, 300);
  };

  return (
    <section className="py-20 px-6 relative z-10">
      <div className="max-w-3xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-black mb-4">
            Need a gentle thought?
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Sometimes a kind word is all we need. Click below for a moment of calm.
          </p>
        </motion.div>

        <motion.div
          className="bg-gradient-to-br from-mint/30 to-sage/10 backdrop-blur-md rounded-3xl p-12 border border-sage/20 shadow-soft text-center relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 right-0 w-96 h-96 bg-sage rounded-full mix-blend-multiply filter blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-moss rounded-full mix-blend-multiply filter blur-3xl" />
          </div>

          <div className="relative z-10">
            <AnimatePresence mode="wait">
              {currentQuote && (
                <motion.div
                  key={currentQuote}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5 }}
                  className="min-h-24 flex items-center justify-center mb-8"
                >
                  <p className="text-2xl md:text-3xl font-heading font-semibold text-black leading-relaxed">
                    "{currentQuote}"
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {!currentQuote && (
              <div className="min-h-24 flex items-center justify-center mb-8">
                <p className="text-gray-500 text-lg">Click the button below to receive a gentle thought...</p>
              </div>
            )}

            <motion.button
              onClick={generateQuote}
              disabled={isAnimating}
              className="px-8 py-3 bg-sage text-white font-heading font-semibold rounded-full shadow-soft hover:shadow-medium transition-all duration-300 flex items-center gap-2 mx-auto disabled:opacity-70"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Sparkles className="w-5 h-5" />
              Give me one gentle thought
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
