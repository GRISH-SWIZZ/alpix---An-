import { motion } from 'framer-motion';
import { X, Check } from 'lucide-react';

export default function WhatAlpixIsNot() {
  return (
    <section className="py-20 px-6 relative z-10">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-black mb-4">
            What ALPIX Is Not
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Setting the right expectations so you know exactly what we are.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* What ALPIX is not */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-heading text-xl font-semibold text-black mb-6 flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
                <X className="w-5 h-5 text-gray-600" />
              </div>
              ALPIX is NOT
            </h3>
            <ul className="space-y-4">
              {['A doctor or medical professional', 'A judge or therapist replacement', 'A substitute for human connection', 'Perfect or always right'].map((item, index) => (
                <motion.li
                  key={index}
                  className="flex items-start gap-3 text-gray-700"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="w-1 h-1 rounded-full bg-gray-600 mt-2 flex-shrink-0" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* But ALPIX IS */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-heading text-xl font-semibold text-black mb-6 flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-sage/20 flex items-center justify-center">
                <Check className="w-5 h-5 text-sage" />
              </div>
              But ALPIX IS
            </h3>
            <ul className="space-y-4">
              {['A calm listener', 'A gentle guide', 'Always here when you need it', 'Completely private and judgment-free'].map((item, index) => (
                <motion.li
                  key={index}
                  className="flex items-start gap-3 text-gray-700"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="w-1 h-1 rounded-full bg-sage mt-2 flex-shrink-0" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
