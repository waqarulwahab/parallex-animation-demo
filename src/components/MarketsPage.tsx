import React from 'react';
import { motion } from 'framer-motion';

/**
 * Markets & Analysis Page
 * Premium market intelligence for sophisticated investors
 */
const MarketsPage: React.FC = () => {
  return (
    <div className="relative min-h-screen py-32 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <motion.div
          className="text-center mb-20"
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
              Market Intelligence
            </span>
          </motion.div>
          <h1 className="text-6xl md:text-7xl font-serif font-bold text-white mb-8">
            Institutional-Grade
            <span className="block bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
              Market Analysis
            </span>
          </h1>
          <p className="text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
            Proprietary research and real-time intelligence from our global network of 
            analysts, economists, and market specialists serving the world's most 
            discerning investors.
          </p>
        </motion.div>

        {/* Live Market Overview */}
        <motion.div
          className="mb-24"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold text-white mb-10 text-center">
            Live Market Indicators
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Gold Futures', value: '$2,438.50', change: '+2.3%', trend: 'up', icon: '🏅' },
              { name: 'Brent Crude', value: '$94.72', change: '+1.8%', trend: 'up', icon: '🛢️' },
              { name: 'EUR/USD', value: '1.0876', change: '-0.4%', trend: 'down', icon: '💱' },
              { name: 'Bitcoin', value: '$67,234', change: '+5.2%', trend: 'up', icon: '₿' },
            ].map((market, index) => (
              <motion.div
                key={market.name}
                className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-amber-400/50 transition-all"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-4xl">{market.icon}</span>
                  <span className={`text-2xl ${market.trend === 'up' ? 'text-emerald-400' : 'text-red-400'}`}>
                    {market.trend === 'up' ? '↗' : '↘'}
                  </span>
                </div>
                <div className="text-white/60 text-sm mb-2">{market.name}</div>
                <div className="text-3xl font-bold text-white mb-2">{market.value}</div>
                <div className={`text-sm font-semibold ${market.trend === 'up' ? 'text-emerald-400' : 'text-red-400'}`}>
                  {market.change}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Premium Services */}
        <motion.div
          className="mb-24"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold text-white mb-10 text-center">
            Exclusive Research Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="bg-gradient-to-br from-amber-900/30 to-amber-800/20 backdrop-blur-xl rounded-2xl p-8 border border-amber-400/30"
              whileHover={{ scale: 1.02, y: -10 }}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl flex items-center justify-center mb-6">
                <span className="text-3xl">📊</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Proprietary Research
              </h3>
              <p className="text-white/70 mb-6 leading-relaxed">
                Access to our award-winning research team's insights, published exclusively 
                for clients managing portfolios above $10M. Deep-dive sector analysis, 
                macro forecasts, and alpha-generating opportunities.
              </p>
              <ul className="space-y-3 text-white/60 text-sm">
                <li className="flex items-start gap-3">
                  <span className="text-amber-400 mt-1">✦</span>
                  <span>Weekly macro outlook from former central bank economists</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-400 mt-1">✦</span>
                  <span>Quarterly commodity supercycle analysis</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-400 mt-1">✦</span>
                  <span>Daily FX strategy notes pre-market open</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-emerald-900/30 to-emerald-800/20 backdrop-blur-xl rounded-2xl p-8 border border-emerald-400/30"
              whileHover={{ scale: 1.02, y: -10 }}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-xl flex items-center justify-center mb-6">
                <span className="text-3xl">🎯</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Bespoke Intelligence
              </h3>
              <p className="text-white/70 mb-6 leading-relaxed">
                Customized market intelligence tailored to your specific investment thesis. 
                Our analysts conduct proprietary field research, supply chain analysis, 
                and on-the-ground due diligence globally.
              </p>
              <ul className="space-y-3 text-white/60 text-sm">
                <li className="flex items-start gap-3">
                  <span className="text-emerald-400 mt-1">✦</span>
                  <span>Custom commodity supply chain mapping</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-emerald-400 mt-1">✦</span>
                  <span>Geopolitical risk assessment for specific trades</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-emerald-400 mt-1">✦</span>
                  <span>Confidential counterparty due diligence</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-blue-900/30 to-blue-800/20 backdrop-blur-xl rounded-2xl p-8 border border-blue-400/30"
              whileHover={{ scale: 1.02, y: -10 }}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center mb-6">
                <span className="text-3xl">⚡</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Real-Time Alerts
              </h3>
              <p className="text-white/70 mb-6 leading-relaxed">
                Immediate notifications of market-moving events, trade opportunities, 
                and risk warnings. Our algorithmic systems monitor 10,000+ data points 
                continuously, filtering only what matters to your portfolio.
              </p>
              <ul className="space-y-3 text-white/60 text-sm">
                <li className="flex items-start gap-3">
                  <span className="text-blue-400 mt-1">✦</span>
                  <span>Unusual options activity detection</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-400 mt-1">✦</span>
                  <span>Central bank policy change predictions</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-400 mt-1">✦</span>
                  <span>Arbitrage opportunity identification</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </motion.div>

        {/* Market Sectors */}
        <motion.div
          className="mb-24"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold text-white mb-10 text-center">
            Coverage Universe
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: 'Precious Metals & Mining',
                description: 'Gold, silver, platinum group metals. Direct relationships with major mines and refineries. Physical delivery capabilities.',
                volume: '$850M Annual',
                expertise: '40+ Years Combined'
              },
              {
                title: 'Energy & Petrochemicals',
                description: 'Crude oil, natural gas, refined products. Strategic storage facilities across three continents.',
                volume: '$1.2B Annual',
                expertise: 'OPEC+ Insights'
              },
              {
                title: 'Agricultural Commodities',
                description: 'Grains, softs, proteins. Direct farm networks in 25 countries. Climate analytics powered by satellite data.',
                volume: '$680M Annual',
                expertise: 'Farm-to-Market'
              },
              {
                title: 'Foreign Exchange',
                description: 'G10 and emerging market currencies. Institutional pricing with sub-millisecond execution.',
                volume: '$5B Daily',
                expertise: 'Tier-1 Liquidity'
              },
              {
                title: 'Base & Industrial Metals',
                description: 'Copper, aluminum, nickel, cobalt. Strategic relationships with smelters and end-users.',
                volume: '$420M Annual',
                expertise: 'Supply Chain Intel'
              },
              {
                title: 'Alternative Investments',
                description: 'Carbon credits, rare earths, lithium. Positioning clients for the energy transition.',
                volume: '$290M Annual',
                expertise: 'Future Markets'
              },
            ].map((sector, index) => (
              <motion.div
                key={sector.title}
                className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 hover:border-amber-400/50 transition-all"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <h3 className="text-2xl font-bold text-white mb-3">{sector.title}</h3>
                <p className="text-white/70 mb-6 text-sm leading-relaxed">
                  {sector.description}
                </p>
                <div className="flex items-center justify-between text-sm">
                  <div>
                    <div className="text-amber-400 font-semibold">{sector.volume}</div>
                    <div className="text-white/40 text-xs">Trading Volume</div>
                  </div>
                  <div className="text-right">
                    <div className="text-emerald-400 font-semibold">{sector.expertise}</div>
                    <div className="text-white/40 text-xs">Team Expertise</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="bg-gradient-to-br from-amber-900/30 to-amber-800/20 backdrop-blur-xl rounded-3xl p-12 border border-amber-400/30">
            <h3 className="text-4xl font-bold text-white mb-6">
              Request Market Intelligence Access
            </h3>
            <p className="text-xl text-white/70 mb-8 max-w-2xl mx-auto">
              Our research is reserved for qualified investors and institutions. 
              Minimum account size: $5M for individual clients, $25M for institutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-10 py-5 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-amber-500/50 transition-all hover:scale-105">
                Schedule Consultation
              </button>
              <button className="px-10 py-5 bg-white/10 backdrop-blur-md text-white rounded-xl font-bold text-lg border border-white/30 hover:bg-white/20 transition-all hover:scale-105">
                Download Sample Report
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default MarketsPage;
