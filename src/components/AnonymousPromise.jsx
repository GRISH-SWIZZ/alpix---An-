import { motion } from 'framer-motion';
import { Lock, Trash2, Eye } from 'lucide-react';

const promises = [
  {
    icon: Lock,
    title: 'No Memory',
    description: 'Your conversations don\'t get saved. Once you leave, they\'re gone.',
  },
  {
    icon: Eye,
    title: 'No Tracking',
    description: 'We don\'t track you, profile you, or follow you around.',
  },
  {
    icon: Trash2,
    title: 'No Storage',
    description: 'Zero data collection. You exist only in the moment with ALPIX.',
  },
];

export default function AnonymousPromise() {
  return (
    <section className="py-20 px-6 bg-white/30 backdrop-blur-sm relative z-10">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-black mb-4">
            Our Promise to You
          </h2>
          <p className="text-lg text-gray-700 font-semibold max-w-2xl mx-auto">
            No memory. No tracking. Just a safe space.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {promises.map((promise, index) => {
            const Icon = promise.icon;
            return (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
              >
                <div className="flex justify-center mb-4">
                  <div className="w-14 h-14 rounded-full bg-sage/10 flex items-center justify-center">
                    <Icon className="w-7 h-7 text-sage" strokeWidth={1.5} />
                  </div>
                </div>
                <h3 className="font-heading text-lg font-semibold text-black mb-2">
                  {promise.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {promise.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
