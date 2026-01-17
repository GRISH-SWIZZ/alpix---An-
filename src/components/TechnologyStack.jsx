import { motion } from 'framer-motion';

const technologies = {
  Frontend: {
    items: ['React (Vite)', 'HTML5 / CSS3', 'JavaScript (ES6+)', 'Custom Chat UI'],
    color: 'from-sage to-sage',
  },
  Backend: {
    items: ['FastAPI', 'Python', 'REST API', 'CORS Enabled'],
    color: 'from-moss to-moss',
  },
  'AI & ML': {
    items: ['Local LLM (OpenHermes / Mistral)', 'llama-cpp-python', 'Prompt Engineering', 'Emotion-Aware Responses'],
    color: 'from-spring to-spring',
  },
  'RAG System': {
    items: ['PDF Knowledge Base', 'LangChain', 'FAISS Vector Store', 'Sentence Transformers Embeddings'],
    color: 'from-sage to-moss',
  },
  'Data Processing': {
    items: ['PyPDF', 'Recursive Text Splitter', 'Smart Chunking', 'Efficient Indexing'],
    color: 'from-moss to-spring',
  },
  'Deployment Ready': {
    items: ['REST API', 'CORS Enabled', 'Frontend–Backend Integration', 'Production Optimized'],
    color: 'from-spring to-sage',
  },
};

export default function TechnologyStack() {
  return (
    <section className="py-20 px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-black mb-4">
            Core Technologies
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Built with modern web and AI technologies to deliver a calm, private, and intelligent emotional companion.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(technologies).map(([category, data], index) => (
            <motion.div
              key={category}
              className={`bg-gradient-to-br ${data.color} rounded-2xl p-6 shadow-soft hover:shadow-medium transition-all duration-300`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -4 }}
            >
              <h3 className="font-heading text-lg font-semibold text-black mb-4">
                {category}
              </h3>
              <ul className="space-y-2">
                {data.items.map((item, itemIndex) => (
                  <motion.li
                    key={itemIndex}
                    className="text-gray-700 text-sm flex items-center gap-2"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: (index * 0.1) + (itemIndex * 0.05) }}
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-white/80" />
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
