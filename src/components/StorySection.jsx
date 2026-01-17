import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

export default function StorySection() {
  return (
    <section className="py-20 px-6 relative z-10 bg-white/40 backdrop-blur-sm">
      <div className="max-w-3xl mx-auto">
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-center mb-6">
            <div className="w-12 h-12 rounded-full bg-sage/20 flex items-center justify-center">
              <Heart className="w-6 h-6 text-sage" />
            </div>
          </div>

          <h2 className="font-heading text-3xl md:text-4xl font-bold text-black mb-8">
            Why ALPIX Exists
          </h2>

          <div className="space-y-6 text-left">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <p className="text-lg text-gray-700 leading-relaxed font-body">
                ALPIX was created for the quiet moments when people don't know who to talk to.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <p className="text-lg text-gray-700 leading-relaxed font-body">
                Those 3 AM thoughts. The overwhelming feeling after a bad day. The confusion when you don't know what you're feeling. The isolation when you feel like no one understands.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <p className="text-lg text-gray-700 leading-relaxed font-body">
                ALPIX is an AI companion that listens without judgment. It understands emotions, responds with empathy, and provides thoughtful guidance based on a wealth of knowledge—all while respecting your privacy completely.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <p className="text-lg text-gray-700 leading-relaxed font-body">
                We built this to answer a simple question: <span className="font-semibold">What if everyone had access to a calm, caring listener whenever they needed one?</span>
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="pt-4"
            >
              <p className="text-xl font-heading font-semibold text-sage">
                Welcome to your calm space.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
