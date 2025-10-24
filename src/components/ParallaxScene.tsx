import React from 'react';
import { motion } from 'framer-motion';
import ParallaxLayer from './ParallaxLayer';
import { useMousePosition } from '../hooks/useParallax';

/**
 * ParallaxScene Component
 * 
 * Orchestrates all parallax layers and manages:
 * - Mouse position tracking
 * - Layer configuration
 * - Scroll-triggered reveal animations
 * - Layer depth and stacking
 * 
 * Layer Configuration Guide:
 * - scrollSpeed: Controls vertical parallax (0.5 = slow, 2 = fast)
 * - mouseIntensity: Controls mouse parallax (0 = none, 1 = normal, 2 = strong)
 * - zIndex: Layer stacking order (higher = closer to viewer)
 * - enableLoop: Set true for continuous horizontal animation
 * 
 * To add more layers:
 * 1. Add a new object to the layers array
 * 2. Create corresponding image in /public/assets/
 * 3. Adjust scrollSpeed and mouseIntensity for depth
 */

interface LayerConfig {
  id: string;
  imageSrc: string;
  alt: string;
  scrollSpeed: number;
  mouseIntensity: number;
  zIndex: number;
  enableLoop?: boolean;
  loopDuration?: number;
  opacity?: number;
  blur?: number;
}

const ParallaxScene: React.FC = () => {
  const { normalizedPosition } = useMousePosition();

  // Layer configuration - adjust these values to change parallax behavior
  // Layer configuration with online images - Trading/Finance themed
  const layers: LayerConfig[] = [
    {
      id: 'layer-1-background',
      imageSrc: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1920&q=80', // Global trading background
      alt: 'Global trading and finance background',
      scrollSpeed: 0.3, // Slowest - appears furthest away
      mouseIntensity: 0.5,
      zIndex: 1,
      opacity: 0.6,
      blur: 2,
    },
    {
      id: 'layer-2-data',
      imageSrc: 'https://images.unsplash.com/photo-1642790106117-e829e14a795f?w=1920&q=80', // Data visualization
      alt: 'Financial data and analytics',
      scrollSpeed: 0.5,
      mouseIntensity: 0.8,
      zIndex: 2,
      enableLoop: true, // Continuous animation
      loopDuration: 90,
      opacity: 0.5,
    },
    {
      id: 'layer-3-city',
      imageSrc: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80', // Modern city
      alt: 'Modern business city skyline',
      scrollSpeed: 0.8,
      mouseIntensity: 1.2,
      zIndex: 3,
      opacity: 0.7,
    },
    {
      id: 'layer-4-charts',
      imageSrc: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=1920&q=80', // Trading charts
      alt: 'Trading charts and graphs',
      scrollSpeed: 1.2,
      mouseIntensity: 1.5,
      zIndex: 4,
      enableLoop: true,
      loopDuration: 60,
      opacity: 0.6,
    },
    {
      id: 'layer-5-foreground',
      imageSrc: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920&q=80', // Business analytics
      alt: 'Business analytics foreground',
      scrollSpeed: 1.8, // Fastest - appears closest
      mouseIntensity: 2,
      zIndex: 5,
      opacity: 0.4,
    },
  ];

  return (
    <div className="relative w-full h-full">
      {/* Container for parallax layers */}
      <div className="fixed inset-0 w-full h-screen overflow-hidden">
        {layers.map((layer) => (
          <ParallaxLayer
            key={layer.id}
            {...layer}
            mouseX={normalizedPosition.x}
            mouseY={normalizedPosition.y}
          />
        ))}
      </div>

      {/* Scrollable content area with fade-in elements */}
      <div className="relative z-10 min-h-[600vh]">
        {/* Hero Section */}
        <motion.div
          className="h-screen flex items-center justify-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <div className="text-center px-4 max-w-5xl">
            <motion.div
              className="inline-block px-6 py-2 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-full border border-emerald-500/50 mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <span className="text-emerald-400 font-semibold text-sm md:text-base">
                Global Trading Excellence Since 2010
              </span>
            </motion.div>
            <motion.h1
              className="text-5xl md:text-7xl lg:text-8xl font-bold text-white drop-shadow-2xl mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Your Trusted Trading
              <span className="block bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                Partner
              </span>
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl text-white/90 drop-shadow-xl mb-8 max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              Connecting global markets with innovative trading solutions. 
              Expertise in commodities, forex, and international trade.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <button className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-lg font-semibold text-lg hover:shadow-2xl hover:shadow-emerald-500/50 transition-all hover:scale-105">
                Start Trading
              </button>
              <button className="px-8 py-4 bg-white/10 backdrop-blur-md text-white rounded-lg font-semibold text-lg border border-white/30 hover:bg-white/20 transition-all hover:scale-105">
                Learn More
              </button>
            </motion.div>
          </div>
        </motion.div>

        {/* Services Section */}
        <motion.div
          className="min-h-screen flex items-center justify-center py-20"
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1 }}
        >
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Our Trading Services
              </h2>
              <p className="text-xl text-white/80 max-w-2xl mx-auto">
                Comprehensive trading solutions tailored to your business needs
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Service 1 */}
              <motion.div
                className="bg-gradient-to-br from-emerald-900/40 to-teal-900/40 backdrop-blur-lg p-8 rounded-2xl border border-emerald-500/30 hover:border-emerald-400/60 transition-all hover:scale-105"
                whileHover={{ y: -10 }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center mb-6">
                  <span className="text-3xl">📈</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Commodity Trading</h3>
                <p className="text-white/70 mb-4">
                  Expert trading in agricultural products, metals, energy, and raw materials with global reach.
                </p>
                <ul className="space-y-2 text-white/60">
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-400">✓</span> Agricultural Commodities
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-400">✓</span> Precious Metals
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-400">✓</span> Energy Products
                  </li>
                </ul>
              </motion.div>

              {/* Service 2 */}
              <motion.div
                className="bg-gradient-to-br from-blue-900/40 to-cyan-900/40 backdrop-blur-lg p-8 rounded-2xl border border-blue-500/30 hover:border-blue-400/60 transition-all hover:scale-105"
                whileHover={{ y: -10 }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mb-6">
                  <span className="text-3xl">💱</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Forex Trading</h3>
                <p className="text-white/70 mb-4">
                  Professional foreign exchange services with competitive rates and instant execution.
                </p>
                <ul className="space-y-2 text-white/60">
                  <li className="flex items-center gap-2">
                    <span className="text-blue-400">✓</span> Major Currency Pairs
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-400">✓</span> Real-time Quotes
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-400">✓</span> 24/7 Trading
                  </li>
                </ul>
              </motion.div>

              {/* Service 3 */}
              <motion.div
                className="bg-gradient-to-br from-purple-900/40 to-pink-900/40 backdrop-blur-lg p-8 rounded-2xl border border-purple-500/30 hover:border-purple-400/60 transition-all hover:scale-105"
                whileHover={{ y: -10 }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mb-6">
                  <span className="text-3xl">🌍</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Import & Export</h3>
                <p className="text-white/70 mb-4">
                  Seamless international trade solutions with logistics and customs support.
                </p>
                <ul className="space-y-2 text-white/60">
                  <li className="flex items-center gap-2">
                    <span className="text-purple-400">✓</span> Global Logistics
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-purple-400">✓</span> Customs Clearance
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-purple-400">✓</span> Documentation
                  </li>
                </ul>
              </motion.div>

              {/* Service 4 */}
              <motion.div
                className="bg-gradient-to-br from-orange-900/40 to-red-900/40 backdrop-blur-lg p-8 rounded-2xl border border-orange-500/30 hover:border-orange-400/60 transition-all hover:scale-105"
                whileHover={{ y: -10 }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center mb-6">
                  <span className="text-3xl">📊</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Market Analysis</h3>
                <p className="text-white/70 mb-4">
                  In-depth market research and analysis to help you make informed trading decisions.
                </p>
                <ul className="space-y-2 text-white/60">
                  <li className="flex items-center gap-2">
                    <span className="text-orange-400">✓</span> Daily Market Reports
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-orange-400">✓</span> Trend Analysis
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-orange-400">✓</span> Risk Assessment
                  </li>
                </ul>
              </motion.div>

              {/* Service 5 */}
              <motion.div
                className="bg-gradient-to-br from-yellow-900/40 to-amber-900/40 backdrop-blur-lg p-8 rounded-2xl border border-yellow-500/30 hover:border-yellow-400/60 transition-all hover:scale-105"
                whileHover={{ y: -10 }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-amber-500 rounded-lg flex items-center justify-center mb-6">
                  <span className="text-3xl">🤝</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Trade Finance</h3>
                <p className="text-white/70 mb-4">
                  Comprehensive financial solutions to support your trading operations.
                </p>
                <ul className="space-y-2 text-white/60">
                  <li className="flex items-center gap-2">
                    <span className="text-yellow-400">✓</span> Letters of Credit
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-yellow-400">✓</span> Trade Financing
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-yellow-400">✓</span> Risk Management
                  </li>
                </ul>
              </motion.div>

              {/* Service 6 */}
              <motion.div
                className="bg-gradient-to-br from-indigo-900/40 to-violet-900/40 backdrop-blur-lg p-8 rounded-2xl border border-indigo-500/30 hover:border-indigo-400/60 transition-all hover:scale-105"
                whileHover={{ y: -10 }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-lg flex items-center justify-center mb-6">
                  <span className="text-3xl">💼</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Consulting Services</h3>
                <p className="text-white/70 mb-4">
                  Expert guidance and strategic consulting for your trading business growth.
                </p>
                <ul className="space-y-2 text-white/60">
                  <li className="flex items-center gap-2">
                    <span className="text-indigo-400">✓</span> Business Strategy
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-indigo-400">✓</span> Market Entry
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-indigo-400">✓</span> Compliance Support
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          className="min-h-screen flex items-center justify-center py-20"
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1 }}
        >
          <div className="max-w-7xl mx-auto px-4">
            <div className="bg-gradient-to-br from-emerald-900/30 to-teal-900/30 backdrop-blur-xl p-12 md:p-16 rounded-3xl border border-emerald-500/30">
              <div className="text-center mb-16">
                <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
                  Our Impact in Numbers
                </h2>
                <p className="text-xl text-white/80 max-w-2xl mx-auto">
                  Building trust through excellence and delivering results that matter
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="text-center">
                  <motion.div
                    className="text-6xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent mb-2"
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                  >
                    15+
                  </motion.div>
                  <div className="text-white/80 text-lg">Years of Experience</div>
                </div>
                <div className="text-center">
                  <motion.div
                    className="text-6xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2"
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                  >
                    500+
                  </motion.div>
                  <div className="text-white/80 text-lg">Global Clients</div>
                </div>
                <div className="text-center">
                  <motion.div
                    className="text-6xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2"
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    $2B+
                  </motion.div>
                  <div className="text-white/80 text-lg">Trading Volume</div>
                </div>
                <div className="text-center">
                  <motion.div
                    className="text-6xl font-bold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent mb-2"
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                  >
                    50+
                  </motion.div>
                  <div className="text-white/80 text-lg">Countries Served</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Why Choose Us Section */}
        <motion.div
          className="min-h-screen flex items-center justify-center py-20"
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1 }}
        >
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Why Choose Us
              </h2>
              <p className="text-xl text-white/80 max-w-2xl mx-auto">
                Your success is our priority. Here's what sets us apart
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div
                className="bg-white/5 backdrop-blur-lg p-8 rounded-2xl border border-white/10 hover:border-emerald-400/50 transition-all"
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">⚡</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-3">Fast Execution</h3>
                    <p className="text-white/70">
                      Lightning-fast trade execution with our advanced trading platform. 
                      Get the best prices with minimal slippage.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="bg-white/5 backdrop-blur-lg p-8 rounded-2xl border border-white/10 hover:border-blue-400/50 transition-all"
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">🔒</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-3">Secure Trading</h3>
                    <p className="text-white/70">
                      Bank-grade security with encrypted transactions. Your funds and data 
                      are protected with the latest security protocols.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="bg-white/5 backdrop-blur-lg p-8 rounded-2xl border border-white/10 hover:border-purple-400/50 transition-all"
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">👥</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-3">Expert Support</h3>
                    <p className="text-white/70">
                      24/7 dedicated support team with industry experts ready to assist 
                      you at every step of your trading journey.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="bg-white/5 backdrop-blur-lg p-8 rounded-2xl border border-white/10 hover:border-orange-400/50 transition-all"
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">🌐</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-3">Global Network</h3>
                    <p className="text-white/70">
                      Access to international markets with our extensive global network of 
                      trading partners and suppliers.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Testimonials Section */}
        <motion.div
          className="min-h-screen flex items-center justify-center py-20"
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1 }}
        >
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Client Testimonials
              </h2>
              <p className="text-xl text-white/80 max-w-2xl mx-auto">
                Don't just take our word for it - hear from our satisfied clients
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.div
                className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg p-8 rounded-2xl border border-white/20"
                whileHover={{ y: -10 }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    JD
                  </div>
                  <div>
                    <div className="font-bold text-white text-lg">John Davis</div>
                    <div className="text-white/60 text-sm">Import/Export Business</div>
                  </div>
                </div>
                <div className="text-yellow-400 mb-4">★★★★★</div>
                <p className="text-white/80 italic">
                  "Outstanding service! Their expertise in commodity trading has helped 
                  us expand our business globally. Highly recommended!"
                </p>
              </motion.div>

              <motion.div
                className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg p-8 rounded-2xl border border-white/20"
                whileHover={{ y: -10 }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    SA
                  </div>
                  <div>
                    <div className="font-bold text-white text-lg">Sarah Ahmed</div>
                    <div className="text-white/60 text-sm">Trading Company CEO</div>
                  </div>
                </div>
                <div className="text-yellow-400 mb-4">★★★★★</div>
                <p className="text-white/80 italic">
                  "Professional team, transparent processes, and excellent market insights. 
                  They've been our trusted partner for over 5 years."
                </p>
              </motion.div>

              <motion.div
                className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg p-8 rounded-2xl border border-white/20"
                whileHover={{ y: -10 }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    MK
                  </div>
                  <div>
                    <div className="font-bold text-white text-lg">Michael Kim</div>
                    <div className="text-white/60 text-sm">Forex Trader</div>
                  </div>
                </div>
                <div className="text-yellow-400 mb-4">★★★★★</div>
                <p className="text-white/80 italic">
                  "Best forex trading platform I've used. Fast execution, competitive spreads, 
                  and amazing customer support. Can't ask for more!"
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="min-h-screen flex items-center justify-center py-20"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1 }}
        >
          <div className="max-w-4xl mx-auto px-4 text-center">
            <div className="bg-gradient-to-br from-emerald-900/50 to-teal-900/50 backdrop-blur-xl p-12 md:p-16 rounded-3xl border border-emerald-500/50">
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
                Ready to Start Trading?
              </h2>
              <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
                Join thousands of satisfied clients who trust us with their trading needs. 
                Get started today and experience the difference.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                <button className="px-10 py-5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-emerald-500/50 transition-all hover:scale-105">
                  Open Free Account
                </button>
                <button className="px-10 py-5 bg-white/10 backdrop-blur-md text-white rounded-xl font-bold text-lg border border-white/30 hover:bg-white/20 transition-all hover:scale-105">
                  Contact Sales Team
                </button>
              </div>
              <div className="flex flex-wrap justify-center gap-8 text-white/60 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-emerald-400">✓</span> No Hidden Fees
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-emerald-400">✓</span> 24/7 Support
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-emerald-400">✓</span> Instant Setup
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ParallaxScene;
