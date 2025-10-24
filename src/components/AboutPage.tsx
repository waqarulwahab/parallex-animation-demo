import React from 'react';
import { motion } from 'framer-motion';

/**
 * About Page - Company Heritage & Leadership
 * Premium content for high-net-worth clients
 */
const AboutPage: React.FC = () => {
  return (
    <div className="relative min-h-screen py-32 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Company Heritage Section */}
        <motion.div
          className="mb-32"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-16">
            <motion.div
              className="inline-block mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <span className="text-amber-400 text-sm font-semibold tracking-[0.3em] uppercase">
                Established 2010
              </span>
            </motion.div>
            <h1 className="text-6xl md:text-7xl font-serif font-bold text-white mb-8">
              Legacy of Excellence
            </h1>
            <p className="text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
              For over fifteen years, GlobalTrade Co. has been the preferred trading partner 
              for discerning investors and corporations worldwide. Our unwavering commitment 
              to discretion, precision, and results has established us as the benchmark 
              for premium trading services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
            <motion.div
              className="text-center"
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center">
                <span className="text-4xl">🏆</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Industry Leadership</h3>
              <p className="text-white/60">
                Recognized globally for setting the highest standards in international trade 
                and financial services excellence.
              </p>
            </motion.div>

            <motion.div
              className="text-center"
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center">
                <span className="text-4xl">🔐</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Absolute Discretion</h3>
              <p className="text-white/60">
                Swiss-level confidentiality standards protecting your interests with 
                military-grade security protocols.
              </p>
            </motion.div>

            <motion.div
              className="text-center"
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
                <span className="text-4xl">💎</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Exclusive Access</h3>
              <p className="text-white/60">
                Privileged entry to invitation-only markets and investment opportunities 
                unavailable to retail traders.
              </p>
            </motion.div>
          </div>

          {/* Certifications & Accreditations */}
          <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl rounded-3xl p-12 border border-white/10">
            <h3 className="text-3xl font-bold text-white mb-8 text-center">
              Regulatory Excellence
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-amber-400 text-2xl font-bold mb-2">FCA</div>
                <div className="text-white/60 text-sm">UK Financial Conduct Authority</div>
              </div>
              <div className="text-center">
                <div className="text-amber-400 text-2xl font-bold mb-2">SEC</div>
                <div className="text-white/60 text-sm">U.S. Securities & Exchange</div>
              </div>
              <div className="text-center">
                <div className="text-amber-400 text-2xl font-bold mb-2">FINMA</div>
                <div className="text-white/60 text-sm">Swiss Financial Market Authority</div>
              </div>
              <div className="text-center">
                <div className="text-amber-400 text-2xl font-bold mb-2">MAS</div>
                <div className="text-white/60 text-sm">Monetary Authority of Singapore</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Leadership Team */}
        <motion.div
          className="mb-32"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6">
              Executive Leadership
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Our senior management team brings over 200 years of combined experience 
              from Goldman Sachs, JPMorgan, and leading sovereign wealth funds.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* CEO */}
            <motion.div
              className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/20 hover:border-amber-400/50 transition-all"
              whileHover={{ y: -10 }}
            >
              <div className="h-64 bg-gradient-to-br from-amber-900/50 to-amber-700/30 flex items-end justify-center p-8">
                <div className="w-32 h-32 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center text-white text-4xl font-bold">
                  JC
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-white mb-2">Jonathan Crawford</h3>
                <p className="text-amber-400 font-semibold mb-4">Chairman & CEO</p>
                <p className="text-white/60 text-sm leading-relaxed mb-4">
                  Former Managing Director at Goldman Sachs International. 30+ years experience 
                  structuring billion-dollar cross-border transactions. Rhodes Scholar, 
                  Harvard MBA.
                </p>
                <div className="flex gap-3">
                  <span className="px-3 py-1 bg-amber-400/10 text-amber-400 rounded-full text-xs">
                    Harvard MBA
                  </span>
                  <span className="px-3 py-1 bg-amber-400/10 text-amber-400 rounded-full text-xs">
                    Goldman Sachs
                  </span>
                </div>
              </div>
            </motion.div>

            {/* CIO */}
            <motion.div
              className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/20 hover:border-emerald-400/50 transition-all"
              whileHover={{ y: -10 }}
            >
              <div className="h-64 bg-gradient-to-br from-emerald-900/50 to-emerald-700/30 flex items-end justify-center p-8">
                <div className="w-32 h-32 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center text-white text-4xl font-bold">
                  DW
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-white mb-2">Dr. David Wong</h3>
                <p className="text-emerald-400 font-semibold mb-4">Chief Investment Officer</p>
                <p className="text-white/60 text-sm leading-relaxed mb-4">
                  Previously Senior Portfolio Manager at Singapore Sovereign Wealth Fund. 
                  PhD in Quantitative Finance from MIT. Manages $8B+ in alternative investments.
                </p>
                <div className="flex gap-3">
                  <span className="px-3 py-1 bg-emerald-400/10 text-emerald-400 rounded-full text-xs">
                    MIT PhD
                  </span>
                  <span className="px-3 py-1 bg-emerald-400/10 text-emerald-400 rounded-full text-xs">
                    Temasek
                  </span>
                </div>
              </div>
            </motion.div>

            {/* CFO */}
            <motion.div
              className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/20 hover:border-blue-400/50 transition-all"
              whileHover={{ y: -10 }}
            >
              <div className="h-64 bg-gradient-to-br from-blue-900/50 to-blue-700/30 flex items-end justify-center p-8">
                <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white text-4xl font-bold">
                  SK
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-white mb-2">Sarah Kensington</h3>
                <p className="text-blue-400 font-semibold mb-4">Chief Financial Officer</p>
                <p className="text-white/60 text-sm leading-relaxed mb-4">
                  Ex-Executive Director at JPMorgan Private Bank. 25+ years in wealth management 
                  and structured finance. CFA, Wharton MBA. Oversees $12B in client assets.
                </p>
                <div className="flex gap-3">
                  <span className="px-3 py-1 bg-blue-400/10 text-blue-400 rounded-full text-xs">
                    Wharton MBA
                  </span>
                  <span className="px-3 py-1 bg-blue-400/10 text-blue-400 rounded-full text-xs">
                    JPMorgan
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Global Presence */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6">
              Global Network
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Strategic offices in the world's premier financial capitals, 
              ensuring 24/7 market access and local expertise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { city: 'London', address: '1 Canary Wharf', region: 'Europe HQ' },
              { city: 'New York', address: 'Park Avenue', region: 'Americas HQ' },
              { city: 'Singapore', address: 'Marina Bay', region: 'Asia-Pacific HQ' },
              { city: 'Dubai', address: 'DIFC', region: 'Middle East HQ' },
              { city: 'Hong Kong', address: 'Central', region: 'Greater China' },
              { city: 'Zurich', address: 'Bahnhofstrasse', region: 'Private Banking' },
              { city: 'Tokyo', address: 'Marunouchi', region: 'Japan Office' },
              { city: 'Geneva', address: 'Rue du Rhône', region: 'Wealth Management' },
            ].map((office, index) => (
              <motion.div
                key={office.city}
                className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg p-6 rounded-xl border border-white/10 hover:border-amber-400/50 transition-all"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-amber-400 text-xl font-bold mb-2">{office.city}</div>
                <div className="text-white/60 text-sm mb-1">{office.address}</div>
                <div className="text-white/40 text-xs">{office.region}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutPage;
