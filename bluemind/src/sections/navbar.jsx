import Link from "../ui/links";
import { motion } from "framer-motion";
import { 
  Waves, 
  Bot, 
  Database, 
  BarChart3, 
  Settings, 
  Menu, 
  X,
  Home,
  Info,
  Brain
} from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home', href: "/dashboard", icon: Home },
    { id: 'analytics', label: 'Analytics', href: "/analytics", icon: BarChart3 },
    { id: 'models', label: 'AI Models', href: "/models", icon: Bot },
    { id: 'about', label: 'About', href: "/about", icon: Info },
  ];

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleNavigation = (href) => {
    navigate(href);
    setIsMenuOpen(false);
  };

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-lg shadow-2xl border-b border-blue-100' 
          : 'bg-white/80 backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Section */}
          <motion.div 
            className="flex items-center space-x-3 cursor-pointer"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            onClick={() => handleNavigation('/dashboard')}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, ease: "linear" }}
              className="p-2 bg-purple-700 rounded-full"
            >
              <Waves className="w-8 h-8 text-blue-300" />
            </motion.div>
            <div className="flex flex-col">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">
                BlueMind
              </h1>
              <p className="text-xs text-purple-300 -mt-1">Marine Intelligence</p>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <motion.div
                  key={item.id}
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <Link
                    href={item.href}
                    variant="Navbar"
                    className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center space-x-2 group ${
                      activeSection === item.id
                        ? 'bg-gradient-to-r from-blue-600 to-teal-600 text-white shadow-lg transform scale-105'
                        : 'text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-teal-50 hover:text-blue-700'
                    }`}
                  >
                    <IconComponent className={`w-5 h-5 transition-transform duration-300 ${activeSection === item.id ? 'scale-110' : 'group-hover:scale-110'}`} />
                    <span>{item.label}</span>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          {/* Settings Button */}
          <div className="hidden md:flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-full hover:bg-purple-700/50 transition-colors"
            >
              <Settings className="w-5 h-5" />
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            onClick={toggleMenu}
            whileTap={{ scale: 0.9 }}
            className="md:hidden p-2 rounded-lg hover:bg-purple-700/50 transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={false}
          animate={{
            height: isMenuOpen ? "auto" : 0,
            opacity: isMenuOpen ? 1 : 0,
          }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="md:hidden overflow-hidden bg-purple-900/95 backdrop-blur-sm absolute left-0 right-0 top-20 border-t border-purple-700"
        >
          <div className="px-4 py-4 space-y-2">
            {navItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <motion.div
                  key={item.id}
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ 
                    x: isMenuOpen ? 0 : -50, 
                    opacity: isMenuOpen ? 1 : 0 
                  }}
                  transition={{ delay: index * 0.1, duration: 0.3 }}
                >
                  <motion.button
                    onClick={() => handleNavigation(item.href)}
                    className={`w-full px-6 py-4 rounded-xl font-semibold transition-all duration-300 flex items-center space-x-3 ${
                      activeSection === item.id
                        ? 'bg-gradient-to-r from-blue-600 to-teal-600 text-white shadow-lg'
                        : 'text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-teal-50 hover:text-blue-700'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <IconComponent className="w-5 h-5" />
                    <span>{item.label}</span>
                  </motion.button>
                </motion.div>
              );
            })}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ 
                x: isMenuOpen ? 0 : -50, 
                opacity: isMenuOpen ? 1 : 0 
              }}
              transition={{ delay: navItems.length * 0.1, duration: 0.3 }}
              className="pt-2 border-t border-purple-700"
            >
              <button className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-purple-700/50 transition-all duration-200 group w-full">
                <Settings className="w-5 h-5 group-hover:text-blue-300 transition-colors" />
                <span className="font-medium group-hover:text-blue-300 transition-colors">
                  Settings
                </span>
              </button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.nav>
  );
};

export default Navbar;