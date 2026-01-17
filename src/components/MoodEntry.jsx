import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, HelpCircle, MessageCircle } from 'lucide-react';

const moods = [
  {
    id: 'low',
    label: 'I feel low',
    icon: Heart,
    color: 'from-sage to-moss',
    message: 'I understand. Let\'s talk about what\'s troubling you.',
  },
  {
    id: 'confused',
    label: 'I feel confused',
    icon: HelpCircle,
    color: 'from-moss to-spring',
    message: 'It\'s okay to feel lost sometimes. Let\'s sort through it together.',
  },
  {
    id: 'talk',
    label: 'I just want to talk',
    icon: MessageCircle,
    color: 'from-spring to-sage',
    message: 'I\'m here and I\'m listening. Tell me anything.',
  },
];

export default function MoodEntry() {
  return (
    <section className="py-20 px-6 relative z-10">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-black mb-4">
            How are you feeling right now?
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Share what's on your mind, and I'll be here to listen with care and understanding.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {moods.map((mood, index) => {
            const Icon = mood.icon;
            return (
              <Link key={mood.id} to="/chat">
                <motion.div
                  className="relative group cursor-pointer h-full"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  whileHover={{ y: -8 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur" />
                  
                  <div className="relative bg-white/60 backdrop-blur-md rounded-2xl p-8 border border-sage/20 shadow-soft group-hover:shadow-medium transition-all duration-300 h-full flex flex-col items-center justify-center text-center">
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${mood.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-8 h-8 text-white" strokeWidth={1.5} />
                    </div>
                    
                    <h3 className="font-heading text-lg font-semibold text-black mb-3">
                      {mood.label}
                    </h3>
                    
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {mood.message}
                    </p>
                  </div>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
