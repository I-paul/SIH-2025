// Base AI Model Component - Reusable wrapper for all AI models
import { motion } from "framer-motion";
import { Brain, Upload, Download, Info } from "lucide-react";

const AIModelBase = ({ 
  title, 
  description, 
  icon: Icon = Brain,
  children,
  isLoading = false,
  className = ""
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden ${className}`}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-6">
        <div className="flex items-center space-x-3">
          <motion.div
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.5 }}
            className="p-2 bg-white/20 rounded-lg"
          >
            <Icon className="w-8 h-8" />
          </motion.div>
          <div>
            <h2 className="text-2xl font-bold">{title}</h2>
            <p className="text-purple-100 mt-1">{description}</p>
          </div>
        </div>
        
        {isLoading && (
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 2, repeat: Infinity }}
            className="h-1 bg-white/30 rounded-full mt-4"
          />
        )}
      </div>
      
      {/* Content */}
      <div className="p-6">
        {children}
      </div>
    </motion.div>
  );
};

export default AIModelBase;