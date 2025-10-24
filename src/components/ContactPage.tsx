import React from 'react';
import { motion } from 'framer-motion';

/**
 * Contact Page - Global Offices & Private Meeting Booking
 */
const ContactPage: React.FC = () => {
  return (
    <div className="relative min-h-screen py-32 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Hero */}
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
              Global Presence
            </span>
          </motion.div>
          <h1 className="text-6xl md:text-7xl font-serif font-bold text-white mb-8">
            Connect With Our
            <span className="block bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
              Global Team
            </span>
          </h1>
          <p className="text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
            Eight strategic offices across four continents. Private consultation rooms 
            available in all locations for confidential discussions.
          </p>
        </motion.div>

        {/* Global Offices */}
        <motion.div
          className="mb-32"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold text-white mb-12 text-center">
            Our Offices Worldwide
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                city: 'London',
                region: 'Europe Headquarters',
                address: 'One Canada Square, Level 42',
                location: 'Canary Wharf, E14 5AB',
                phone: '+44 20 7946 0958',
                email: 'london@globaltrade.com',
                hours: 'Mon-Fri: 7:00 AM - 8:00 PM GMT',
                image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600&q=80'
              },
              {
                city: 'New York',
                region: 'Americas Headquarters',
                address: '520 Park Avenue, 52nd Floor',
                location: 'Manhattan, NY 10022',
                phone: '+1 212 661 7500',
                email: 'newyork@globaltrade.com',
                hours: 'Mon-Fri: 7:00 AM - 8:00 PM EST',
                image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600&q=80'
              },
              {
                city: 'Singapore',
                region: 'Asia-Pacific Headquarters',
                address: 'One Raffles Quay, Level 50',
                location: 'Marina Bay, 048583',
                phone: '+65 6808 7900',
                email: 'singapore@globaltrade.com',
                hours: 'Mon-Fri: 8:00 AM - 7:00 PM SGT',
                image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=600&q=80'
              },
              {
                city: 'Dubai',
                region: 'Middle East Headquarters',
                address: 'Gate Village 10, Level 4',
                location: 'DIFC, Dubai',
                phone: '+971 4 509 6200',
                email: 'dubai@globaltrade.com',
                hours: 'Sun-Thu: 8:00 AM - 6:00 PM GST',
                image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80'
              },
              {
                city: 'Hong Kong',
                region: 'Greater China Office',
                address: 'Two International Finance Centre',
                location: 'Central, Hong Kong',
                phone: '+852 2918 7800',
                email: 'hongkong@globaltrade.com',
                hours: 'Mon-Fri: 9:00 AM - 6:00 PM HKT',
                image: 'https://images.unsplash.com/photo-1536599018102-9f803c140fc1?w=600&q=80'
              },
              {
                city: 'Zurich',
                region: 'Private Banking Office',
                address: 'Bahnhofstrasse 45',
                location: '8001 Zürich',
                phone: '+41 44 224 1800',
                email: 'zurich@globaltrade.com',
                hours: 'Mon-Fri: 8:00 AM - 6:00 PM CET',
                image: 'https://images.unsplash.com/photo-1559564484-e48c8f7e3d0e?w=600&q=80'
              },
              {
                city: 'Tokyo',
                region: 'Japan Office',
                address: 'Marunouchi Trust Tower',
                location: 'Chiyoda-ku, Tokyo',
                phone: '+81 3 4520 8900',
                email: 'tokyo@globaltrade.com',
                hours: 'Mon-Fri: 9:00 AM - 6:00 PM JST',
                image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80'
              },
              {
                city: 'Geneva',
                region: 'Wealth Management Office',
                address: 'Rue du Rhône 118',
                location: '1204 Geneva',
                phone: '+41 22 818 5900',
                email: 'geneva@globaltrade.com',
                hours: 'Mon-Fri: 8:00 AM - 6:00 PM CET',
                image: 'https://images.unsplash.com/photo-1601020847490-0b4b85c7ba48?w=600&q=80'
              },
            ].map((office, index) => (
              <motion.div
                key={office.city}
                className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/10 hover:border-amber-400/50 transition-all group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -10 }}
              >
                <div 
                  className="h-40 bg-cover bg-center relative"
                  style={{ backgroundImage: `url(${office.image})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/20" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="text-2xl font-bold text-white">{office.city}</div>
                    <div className="text-amber-400 text-sm font-semibold">{office.region}</div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="space-y-3 text-sm">
                    <div>
                      <div className="text-white/90 font-medium">{office.address}</div>
                      <div className="text-white/50 text-xs">{office.location}</div>
                    </div>
                    <div className="flex items-center gap-2 text-white/70">
                      <span className="text-emerald-400">📞</span>
                      <span>{office.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/70">
                      <span className="text-blue-400">✉️</span>
                      <span className="text-xs">{office.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/50 text-xs">
                      <span className="text-amber-400">🕐</span>
                      <span>{office.hours}</span>
                    </div>
                  </div>
                  <button className="mt-4 w-full py-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-lg text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                    Book Appointment
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Contact Methods */}
        <motion.div
          className="mb-32"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold text-white mb-12 text-center">
            How to Reach Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <motion.div
              className="bg-gradient-to-br from-emerald-900/30 to-emerald-800/20 backdrop-blur-xl rounded-2xl p-8 border border-emerald-400/30 text-center"
              whileHover={{ scale: 1.05, y: -10 }}
            >
              <div className="text-5xl mb-4">📞</div>
              <h3 className="text-xl font-bold text-white mb-3">Phone</h3>
              <p className="text-white/60 text-sm mb-4">
                24/7 dedicated hotline for Diamond & Black clients
              </p>
              <div className="text-emerald-400 font-semibold">+1 888 GTRADE 1</div>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-blue-900/30 to-blue-800/20 backdrop-blur-xl rounded-2xl p-8 border border-blue-400/30 text-center"
              whileHover={{ scale: 1.05, y: -10 }}
            >
              <div className="text-5xl mb-4">✉️</div>
              <h3 className="text-xl font-bold text-white mb-3">Email</h3>
              <p className="text-white/60 text-sm mb-4">
                Secure encrypted email for sensitive matters
              </p>
              <div className="text-blue-400 font-semibold text-sm">private@globaltrade.com</div>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-purple-900/30 to-purple-800/20 backdrop-blur-xl rounded-2xl p-8 border border-purple-400/30 text-center"
              whileHover={{ scale: 1.05, y: -10 }}
            >
              <div className="text-5xl mb-4">💬</div>
              <h3 className="text-xl font-bold text-white mb-3">Messaging</h3>
              <p className="text-white/60 text-sm mb-4">
                WhatsApp, Signal, or Telegram for instant communication
              </p>
              <div className="text-purple-400 font-semibold">Request Number</div>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-amber-900/30 to-amber-800/20 backdrop-blur-xl rounded-2xl p-8 border border-amber-400/30 text-center"
              whileHover={{ scale: 1.05, y: -10 }}
            >
              <div className="text-5xl mb-4">🏢</div>
              <h3 className="text-xl font-bold text-white mb-3">In Person</h3>
              <p className="text-white/60 text-sm mb-4">
                Private meeting rooms available with 48hr notice
              </p>
              <div className="text-amber-400 font-semibold">Schedule Visit</div>
            </motion.div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-12 border border-white/10">
            <h2 className="text-4xl font-bold text-white mb-3 text-center">
              Request Consultation
            </h2>
            <p className="text-center text-white/60 mb-10">
              All inquiries are handled with strict confidentiality. Response within 24 hours.
            </p>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">Full Name *</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-white/40 focus:border-amber-400 focus:outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">Email Address *</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-white/40 focus:border-amber-400 focus:outline-none transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-white/40 focus:border-amber-400 focus:outline-none transition-all"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">Preferred Office</label>
                  <select className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:border-amber-400 focus:outline-none transition-all">
                    <option value="">Select Location</option>
                    <option value="london">London</option>
                    <option value="newyork">New York</option>
                    <option value="singapore">Singapore</option>
                    <option value="dubai">Dubai</option>
                    <option value="hongkong">Hong Kong</option>
                    <option value="zurich">Zurich</option>
                    <option value="tokyo">Tokyo</option>
                    <option value="geneva">Geneva</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">Account Size Range</label>
                <select className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:border-amber-400 focus:outline-none transition-all">
                  <option value="">Select Range</option>
                  <option value="5-25m">$5M - $25M (Platinum)</option>
                  <option value="25-100m">$25M - $100M (Diamond)</option>
                  <option value="100m+">$100M+ (Black)</option>
                  <option value="corporate">Corporate/Institutional</option>
                </select>
              </div>

              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">Message *</label>
                <textarea
                  rows={5}
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-white/40 focus:border-amber-400 focus:outline-none transition-all resize-none"
                  placeholder="Tell us about your trading requirements and objectives..."
                />
              </div>

              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="privacy"
                  className="mt-1 w-4 h-4 bg-white/5 border border-white/20 rounded"
                />
                <label htmlFor="privacy" className="text-white/60 text-sm">
                  I agree to the terms of service and acknowledge that my information will be handled 
                  in accordance with GlobalTrade Co.'s privacy policy and Swiss banking standards.
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-5 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-amber-500/50 transition-all hover:scale-[1.02]"
              >
                Submit Confidential Inquiry
              </button>

              <div className="text-center text-white/50 text-xs">
                🔒 All communications are encrypted end-to-end
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ContactPage;
