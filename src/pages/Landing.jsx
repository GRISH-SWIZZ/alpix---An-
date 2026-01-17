import Header from '../components/Header';
import Footer from '../components/Footer';

import { GooeyText } from '../components/ui/gooey-text-morphing';
import MoodEntry from '../components/MoodEntry';
import StorySection from '../components/StorySection';
import QuoteGenerator from '../components/QuoteGenerator';
import TechnologyStack from '../components/TechnologyStack';
import AnonymousPromise from '../components/AnonymousPromise';
import WhatAlpixIsNot from '../components/WhatAlpixIsNot';
import FinalCTA from '../components/FinalCTA';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function Landing() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Floating background words */}


      {/* Animated background elements with enhanced effects */}


      <Header />

      {/* Hero Section - Enhanced with better centering and layout */}
      <section className="relative pt-32 pb-24 px-6 z-10 min-h-screen flex items-center justify-center">
        <div className="max-w-4xl w-full">
          <motion.div
            className="text-center space-y-6 flex flex-col items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            {/* Decorative badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-block"
            >
              <div className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-xs font-heading text-white uppercase tracking-widest backdrop-blur-sm">
                Empathetic AI Technology
              </div>
            </motion.div>

            {/* GooeyText Heading - Centered */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="w-full"
            >
              <GooeyText
                texts={[
                  "Your Companion",
                  "Your Calm",
                  "Your Space",
                  "Your Peace",
                  "Your Guide",
                  "Your Shelter",
                  "Your Light",
                  "Your Support",
                  "Your Voice",
                  "Your Anchor"
                ]}
                morphTime={1}
                cooldownTime={0.6}
                className="min-h-32 flex items-center justify-center"
                textClassName="font-heading font-bold text-5xl md:text-7xl text-white drop-shadow-lg"
              />
            </motion.div>

            {/* Main Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="pt-4 w-full max-w-3xl"
            >
              <h2 className="text-lg md:text-2xl font-body font-semibold text-white leading-relaxed drop-shadow-md">
                An empathetic AI built with RAG and local LLM intelligence.
              </h2>
            </motion.div>

            {/* Extended Description */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="pt-2 w-full max-w-2xl"
            >
              <p className="text-base md:text-lg text-white/90 leading-relaxed font-body drop-shadow-md">
                Experience a new kind of emotional support. ALPIX combines advanced AI technology with genuine empathy to provide a private, thoughtful companion that truly listens and understands what you're going through.
              </p>
            </motion.div>

            {/* Trust Badges with Animation */}
            <motion.div
              className="flex flex-wrap items-center justify-center gap-3 pt-8 w-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                className="px-4 py-3 bg-black/40 backdrop-blur-md rounded-full text-sm text-white border border-white/20 shadow-soft cursor-default"
              >
                <Sparkles className="inline-block w-4 h-4 mr-2 text-white" />
                <span className="font-heading font-medium">Free to use</span>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                className="px-4 py-3 bg-black/40 backdrop-blur-md rounded-full text-sm text-white border border-white/20 shadow-soft cursor-default"
              >
                <Sparkles className="inline-block w-4 h-4 mr-2 text-white" />
                <span className="font-heading font-medium">Completely private</span>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                className="px-4 py-3 bg-black/40 backdrop-blur-md rounded-full text-sm text-white border border-white/20 shadow-soft cursor-default"
              >
                <Sparkles className="inline-block w-4 h-4 mr-2 text-white" />
                <span className="font-heading font-medium">No data stored</span>
              </motion.div>
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="pt-8"
            >
              <Link to="/chat">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white text-black font-heading font-bold text-lg rounded-full shadow-medium hover:shadow-strong transition-all duration-300 hover:bg-gray-100"
                >
                  Start Your Journey
                </motion.button>
              </Link>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="pt-12"
            >
              <div className="text-white/80 text-sm font-heading">Scroll to explore</div>
              <div className="flex justify-center pt-2">
                <svg className="w-6 h-6 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Mood Entry Section */}
      <MoodEntry />

      {/* Story Section */}
      <StorySection />

      {/* Quote Generator */}
      <QuoteGenerator />

      {/* Anonymous Promise */}
      <AnonymousPromise />

      {/* Technology Stack */}
      <TechnologyStack />

      {/* What ALPIX is Not */}
      <WhatAlpixIsNot />

      {/* Final CTA */}
      <FinalCTA />

      <Footer />
    </div>
  );
}
