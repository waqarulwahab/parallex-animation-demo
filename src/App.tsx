import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import ParallaxScene from './components/ParallaxScene';
import AboutPage from './components/AboutPage';
import MarketsPage from './components/MarketsPage';
import SolutionsPage from './components/SolutionsPage';
import ContactPage from './components/ContactPage';

/**
 * Main App Component with React Router
 */
function App() {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <div className="relative w-full min-h-screen bg-gradient-to-b from-gray-900 via-black to-gray-900">
      {/* Fixed Header Overlay */}
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-sm bg-black/30 border-b border-white/10"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo/Brand */}
            <Link to="/">
              <motion.div
                className="flex items-center space-x-3 cursor-pointer"
                whileHover={{ scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">GT</span>
                </div>
                <div className="hidden sm:block">
                  <h1 className="text-white font-bold text-xl">GlobalTrade Co.</h1>
                  <p className="text-white/60 text-xs">Your Trading Partner</p>
                </div>
              </motion.div>
            </Link>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {[
                { label: 'Home', path: '/' },
                { label: 'About', path: '/about' },
                { label: 'Markets', path: '/markets' },
                { label: 'Solutions', path: '/solutions' },
                { label: 'Contact', path: '/contact' },
              ].map((item) => (
                <Link key={item.path} to={item.path}>
                  <motion.span
                    className={`text-sm font-medium transition-colors ${
                      location.pathname === item.path
                        ? 'text-amber-400'
                        : 'text-white/80 hover:text-white'
                    }`}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {item.label}
                  </motion.span>
                </Link>
              ))}
            </nav>

            {/* CTA Button */}
            <Link to="/contact">
              <motion.button
                className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-lg text-sm font-semibold hover:shadow-lg hover:shadow-emerald-500/50 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Started
              </motion.button>
            </Link>
          </div>
        </div>
      </motion.header>

      {/* Main Content with Routes */}
      <main className="relative">
        <Routes>
          <Route path="/" element={<ParallaxScene />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/markets" element={<MarketsPage />} />
          <Route path="/solutions" element={<SolutionsPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>

      {/* Footer Overlay - Only show on home page */}
      {isHomePage && (
        <>
          <motion.footer
            className="fixed bottom-0 left-0 right-0 z-50 backdrop-blur-sm bg-black/30 border-t border-white/10"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-12 md:h-14">
                <p className="text-white/60 text-xs md:text-sm">
                  © 2025 GlobalTrade Co. All rights reserved. | Trading Excellence Since 2010
                </p>
                <div className="flex items-center space-x-4">
                  <motion.a
                    href="#"
                    className="text-white/60 hover:text-white transition-colors text-xs md:text-sm"
                    whileHover={{ scale: 1.1 }}
                  >
                    Terms
                  </motion.a>
                  <motion.a
                    href="#"
                    className="text-white/60 hover:text-white transition-colors text-xs md:text-sm"
                    whileHover={{ scale: 1.1 }}
                  >
                    Privacy
                  </motion.a>
                  <motion.a
                    href="#"
                    className="text-white/60 hover:text-white transition-colors text-xs md:text-sm"
                    whileHover={{ scale: 1.1 }}
                  >
                    Regulatory
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.footer>

          {/* Scroll Indicator */}
          <motion.div
            className="fixed bottom-20 md:bottom-20 left-1/2 -translate-x-1/2 z-40"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.5, repeat: Infinity, repeatType: 'reverse' }}
          >
            <div className="flex flex-col items-center space-y-2">
              <p className="text-white/60 text-xs uppercase tracking-wider">Scroll to Explore</p>
              <svg
                className="w-6 h-6 text-white/60"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
              </svg>
            </div>
          </motion.div>
        </>
      )}

      {/* Footer for other pages */}
      {!isHomePage && (
        <footer className="relative bg-black/50 backdrop-blur-sm border-t border-white/10 py-12 mt-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-xl">GT</span>
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg">GlobalTrade Co.</h3>
                    <p className="text-white/60 text-xs">Trading Excellence</p>
                  </div>
                </div>
                <p className="text-white/60 text-sm">
                  Serving high-net-worth individuals and institutions since 2010.
                </p>
              </div>

              <div>
                <h4 className="text-white font-semibold mb-4">Company</h4>
                <ul className="space-y-2 text-sm text-white/60">
                  <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                  <li><Link to="/markets" className="hover:text-white transition-colors">Markets</Link></li>
                  <li><Link to="/solutions" className="hover:text-white transition-colors">Solutions</Link></li>
                  <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                </ul>
              </div>

              <div>
                <h4 className="text-white font-semibold mb-4">Memberships</h4>
                <ul className="space-y-2 text-sm text-white/60">
                  <li><a href="#" className="hover:text-white transition-colors">Platinum ($5M+)</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Diamond ($25M+)</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Black ($100M+)</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Institutional</a></li>
                </ul>
              </div>

              <div>
                <h4 className="text-white font-semibold mb-4">Legal</h4>
                <ul className="space-y-2 text-sm text-white/60">
                  <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Regulatory Compliance</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Risk Disclosure</a></li>
                </ul>
              </div>
            </div>

            <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between">
              <p className="text-white/60 text-xs md:text-sm mb-4 md:mb-0">
                © 2025 GlobalTrade Co. All rights reserved. | Regulated by FCA, SEC, FINMA, MAS
              </p>
              <div className="flex items-center space-x-4">
                <a href="#" className="text-white/60 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
                </a>
                <a href="#" className="text-white/60 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
              </div>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}

export default App;
