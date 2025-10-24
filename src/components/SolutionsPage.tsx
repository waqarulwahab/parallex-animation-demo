import React from 'react';
import { motion } from 'framer-motion';

/**
 * Premium Solutions Page
 * White-glove services for ultra-high-net-worth individuals and family offices
 */
const SolutionsPage: React.FC = () => {
  return (
    <div className="relative min-h-screen py-32 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <motion.div
          className="text-center mb-24"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-block mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <span className="text-amber-400 text-sm font-semibold tracking-[0.3em] uppercase">
              White-Glove Service
            </span>
          </motion.div>
          <h1 className="text-6xl md:text-7xl font-serif font-bold text-white mb-8">
            Bespoke Trading
            <span className="block bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
              Solutions
            </span>
          </h1>
          <p className="text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
            Tailored exclusively for family offices, sovereign wealth funds, and 
            ultra-high-net-worth individuals requiring discretion, sophistication, 
            and unparalleled execution quality.
          </p>
        </motion.div>

        {/* Premium Tiers */}
        <motion.div
          className="mb-32"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold text-white mb-12 text-center">
            Membership Tiers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Platinum Tier */}
            <motion.div
              className="bg-gradient-to-br from-slate-800/50 to-slate-900/30 backdrop-blur-xl rounded-3xl p-8 border-2 border-slate-400/30 relative overflow-hidden"
              whileHover={{ scale: 1.02, y: -10 }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-slate-400/20 to-transparent rounded-full -mr-16 -mt-16" />
              <div className="relative">
                <div className="text-slate-400 text-sm font-semibold mb-2 tracking-wide">PLATINUM</div>
                <h3 className="text-3xl font-bold text-white mb-4">Elite Access</h3>
                <div className="mb-6">
                  <div className="text-4xl font-bold text-white mb-2">$5M+</div>
                  <div className="text-white/60 text-sm">Minimum Account Size</div>
                </div>
                <ul className="space-y-4 text-white/70 text-sm mb-8">
                  <li className="flex items-start gap-3">
                    <span className="text-slate-400 mt-1">✦</span>
                    <span>Dedicated relationship manager</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-slate-400 mt-1">✦</span>
                    <span>Priority trade execution</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-slate-400 mt-1">✦</span>
                    <span>Quarterly strategy reviews</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-slate-400 mt-1">✦</span>
                    <span>Access to premium research</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-slate-400 mt-1">✦</span>
                    <span>Invitation to annual summit</span>
                  </li>
                </ul>
                <button className="w-full py-4 bg-gradient-to-r from-slate-500 to-slate-600 text-white rounded-xl font-semibold hover:shadow-xl transition-all">
                  Inquire
                </button>
              </div>
            </motion.div>

            {/* Diamond Tier */}
            <motion.div
              className="bg-gradient-to-br from-blue-900/50 to-blue-950/30 backdrop-blur-xl rounded-3xl p-8 border-2 border-blue-400/50 relative overflow-hidden transform scale-105"
              whileHover={{ scale: 1.07, y: -10 }}
            >
              <div className="absolute -top-8 right-0 bg-gradient-to-r from-blue-400 to-cyan-400 text-black text-xs font-bold px-6 py-2 rounded-full transform rotate-12">
                MOST POPULAR
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/30 to-transparent rounded-full -mr-16 -mt-16" />
              <div className="relative">
                <div className="text-blue-400 text-sm font-semibold mb-2 tracking-wide">DIAMOND</div>
                <h3 className="text-3xl font-bold text-white mb-4">Concierge Service</h3>
                <div className="mb-6">
                  <div className="text-4xl font-bold text-white mb-2">$25M+</div>
                  <div className="text-white/60 text-sm">Minimum Account Size</div>
                </div>
                <ul className="space-y-4 text-white/70 text-sm mb-8">
                  <li className="flex items-start gap-3">
                    <span className="text-blue-400 mt-1">✦</span>
                    <span>Senior partner oversight</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-400 mt-1">✦</span>
                    <span>Institutional-grade execution</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-400 mt-1">✦</span>
                    <span>Monthly executive briefings</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-400 mt-1">✦</span>
                    <span>Bespoke research & intelligence</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-400 mt-1">✦</span>
                    <span>Co-investment opportunities</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-400 mt-1">✦</span>
                    <span>Private aviation coordination</span>
                  </li>
                </ul>
                <button className="w-full py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-semibold hover:shadow-2xl hover:shadow-blue-500/50 transition-all">
                  Apply Now
                </button>
              </div>
            </motion.div>

            {/* Black Tier */}
            <motion.div
              className="bg-gradient-to-br from-amber-900/50 to-amber-950/30 backdrop-blur-xl rounded-3xl p-8 border-2 border-amber-400/50 relative overflow-hidden"
              whileHover={{ scale: 1.02, y: -10 }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-400/30 to-transparent rounded-full -mr-16 -mt-16" />
              <div className="relative">
                <div className="text-amber-400 text-sm font-semibold mb-2 tracking-wide">BLACK</div>
                <h3 className="text-3xl font-bold text-white mb-4">By Invitation Only</h3>
                <div className="mb-6">
                  <div className="text-4xl font-bold text-white mb-2">$100M+</div>
                  <div className="text-white/60 text-sm">Minimum Account Size</div>
                </div>
                <ul className="space-y-4 text-white/70 text-sm mb-8">
                  <li className="flex items-start gap-3">
                    <span className="text-amber-400 mt-1">✦</span>
                    <span>CEO & Chairman direct access</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-amber-400 mt-1">✦</span>
                    <span>Block trade facilitation</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-amber-400 mt-1">✦</span>
                    <span>Weekly market strategy calls</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-amber-400 mt-1">✦</span>
                    <span>Proprietary deal flow</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-amber-400 mt-1">✦</span>
                    <span>Sovereign-level discretion</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-amber-400 mt-1">✦</span>
                    <span>Global concierge services</span>
                  </li>
                </ul>
                <button className="w-full py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-xl font-semibold hover:shadow-2xl hover:shadow-amber-500/50 transition-all">
                  Request Invitation
                </button>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Specialized Services */}
        <motion.div
          className="mb-32"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold text-white mb-12 text-center">
            Specialized Capabilities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: '🏛️',
                title: 'Family Office Solutions',
                description: 'Comprehensive multi-generational wealth structuring, including commodity hedging, currency management, and alternative asset allocation. We serve 50+ single-family offices globally.',
                features: ['Multi-generational planning', 'Tax-efficient structuring', 'Succession advisory']
              },
              {
                icon: '🏢',
                title: 'Corporate Treasury',
                description: 'Enterprise-grade FX hedging and commodity procurement for Fortune 500 companies and multinational corporations. Manage input cost volatility with sophisticated derivatives.',
                features: ['Raw material hedging', 'FX risk management', 'Working capital optimization']
              },
              {
                icon: '🏦',
                title: 'Institutional Block Trading',
                description: 'Discreet execution of large positions without market impact. Our dark pool access and relationships with prime brokers ensure optimal fills for $50M+ trades.',
                features: ['Anonymous execution', 'Price improvement', 'Minimal slippage']
              },
              {
                icon: '🌍',
                title: 'Cross-Border Structuring',
                description: 'Navigate international trade complexity with our legal and tax specialists. From letters of credit to trade finance, we facilitate seamless global transactions.',
                features: ['Regulatory compliance', 'Tax treaty optimization', 'Customs facilitation']
              },
              {
                icon: '💎',
                title: 'Physical Delivery',
                description: 'Unlike paper contracts, we facilitate actual physical settlement of precious metals, energy products, and agricultural commodities with secure logistics worldwide.',
                features: ['Vault storage', 'Insured transport', 'Assay verification']
              },
              {
                icon: '🔬',
                title: 'ESG & Sustainability',
                description: 'Position portfolios for the energy transition. Carbon credit trading, renewable energy certificates, and green commodity sourcing with full transparency.',
                features: ['Carbon offset programs', 'Green metals sourcing', 'Impact reporting']
              },
            ].map((service, index) => (
              <motion.div
                key={service.title}
                className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 hover:border-amber-400/50 transition-all"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="text-5xl mb-6">{service.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-white/70 mb-6 leading-relaxed">{service.description}</p>
                <div className="space-y-2">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3 text-sm">
                      <span className="w-1.5 h-1.5 bg-amber-400 rounded-full" />
                      <span className="text-white/60">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Success Stories */}
        <motion.div
          className="mb-32"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold text-white mb-12 text-center">
            Client Outcomes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="bg-gradient-to-br from-emerald-900/30 to-emerald-800/20 backdrop-blur-xl rounded-2xl p-8 border border-emerald-400/30"
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-6xl font-bold text-emerald-400 mb-4">23%</div>
              <div className="text-white text-lg font-semibold mb-2">Average Alpha Generated</div>
              <div className="text-white/60 text-sm">
                Across 50+ family office portfolios over 5-year period vs. benchmark commodities index
              </div>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-blue-900/30 to-blue-800/20 backdrop-blur-xl rounded-2xl p-8 border border-blue-400/30"
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-6xl font-bold text-blue-400 mb-4">$4.2B</div>
              <div className="text-white text-lg font-semibold mb-2">Saved in Currency Hedging</div>
              <div className="text-white/60 text-sm">
                For multinational corporate clients through sophisticated FX derivatives strategies
              </div>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-amber-900/30 to-amber-800/20 backdrop-blur-xl rounded-2xl p-8 border border-amber-400/30"
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-6xl font-bold text-amber-400 mb-4">100%</div>
              <div className="text-white text-lg font-semibold mb-2">Client Retention</div>
              <div className="text-white/60 text-sm">
                Diamond and Black tier clients since inception - zero attrition in premium segment
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Final CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="bg-gradient-to-br from-amber-900/40 to-amber-800/30 backdrop-blur-xl rounded-3xl p-16 border-2 border-amber-400/40">
            <h3 className="text-5xl font-bold text-white mb-6">
              Begin Your Partnership
            </h3>
            <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              Our client onboarding is highly selective. We accept fewer than 20 new 
              relationships annually to maintain our commitment to personalized service.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button className="px-12 py-6 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-xl font-bold text-xl hover:shadow-2xl hover:shadow-amber-500/50 transition-all hover:scale-105">
                Schedule Private Consultation
              </button>
              <button className="px-12 py-6 bg-white/10 backdrop-blur-md text-white rounded-xl font-bold text-xl border-2 border-amber-400/50 hover:bg-white/20 transition-all hover:scale-105">
                Download Brochure
              </button>
            </div>
            <div className="mt-10 flex items-center justify-center gap-8 text-white/50 text-sm">
              <span>✦ Confidential Process</span>
              <span>✦ No Obligation</span>
              <span>✦ 48hr Response Time</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SolutionsPage;
