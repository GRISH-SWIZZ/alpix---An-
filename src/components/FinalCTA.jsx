import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function FinalCTA() {
  return (
    <section className="py-32 px-6 relative z-10">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-black mb-6">
            You Are Safe Here
          </h2>

          <p className="text-xl text-gray-700 mb-10 leading-relaxed max-w-2xl mx-auto font-body">
            No judgment. No memory. No pressure. Just a calm space where you can be yourself.
          </p>

          <Link to="/chat">
            <motion.button
              className="px-10 py-4 bg-sage text-white font-heading font-bold text-lg rounded-full shadow-soft hover:shadow-medium transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Begin Your Conversation
            </motion.button>
          </Link>

          <p className="text-sm text-gray-500 mt-8">
            No account needed. No data saved. It's just between you and ALPIX.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
