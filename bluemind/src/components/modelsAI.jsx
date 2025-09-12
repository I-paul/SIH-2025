// AI Models Hub - Main page for all AI model interfaces
import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Brain, 
  Dna, 
  Droplets, 
  Waves, 
  TrendingUp, 
  Microscope,
  ChevronRight,
  Sparkles,
  Zap
} from "lucide-react";
import EDNAClassificationModel from "../sections/model";

const ModelsAI = () => {
  const [selectedModel, setSelectedModel] = useState(null);

  // Available AI models configuration
  const aiModels = [
    {
      id: 'edna-classification',
      title: 'eDNA Species Classification',
      description: 'Identify marine species from environmental DNA sequences with advanced machine learning',
      icon: Dna,
      color: 'from-blue-500 to-teal-500',
      features: ['Species Identification', 'Habitat Analysis', 'Distribution Mapping', 'Abundance Estimation'],
      status: 'available',
      accuracy: '94%',
      component: EDNAClassificationModel
    },
    {
      id: 'rag-query-model',
      title: 'RAG Query Model',
      description: 'Ask natural-language questions over your marine datasets with retrieval‑augmented generation. Returns answers with cited sources.',
      icon: Brain,
      color: 'from-cyan-500 to-blue-600',
      features: ['Semantic Search', 'Context-aware Q&A', 'Source Citations', 'Multi-document Retrieval'],
      status: 'coming-soon',
      accuracy: 'N/A',
      component: null
    },
    {
      id: 'ocean-current',
      title: 'Ocean Current Prediction',
      description: 'Predict ocean current patterns and marine weather using deep learning algorithms',
      icon: Waves,
      color: 'from-indigo-500 to-purple-500',
      features: ['Current Modeling', 'Weather Prediction', 'Climate Analysis', 'Route Optimization'],
      status: 'coming-soon',
      accuracy: '89%',
      component: null
    },
    {
      id: 'biodiversity-trends',
      title: 'Biodiversity Trend Analysis',
      description: 'Track and predict marine biodiversity changes using long-term data analysis',
      icon: TrendingUp,
      color: 'from-green-500 to-emerald-500',
      features: ['Population Trends', 'Ecosystem Health', 'Conservation Insights', 'Risk Assessment'],
      status: 'coming-soon',
      accuracy: '91%',
      component: null
    }
  ];

  const ModelCard = ({ model }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
      className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm cursor-pointer"
      onClick={() => model.status === 'available' && setSelectedModel(model.id)}
    >
      {/* Header */}
      <div className={`h-32 bg-gradient-to-br ${model.color} relative overflow-hidden`}>
        <div className="absolute inset-0 bg-black/10" />
        <div className="absolute top-4 right-4">
          {model.status === 'available' ? (
            <div className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold">
              AVAILABLE
            </div>
          ) : (
            <div className="bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-bold">
              COMING SOON
            </div>
          )}
        </div>
        <div className="absolute bottom-4 left-4 text-white">
          <model.icon className="w-8 h-8" />
        </div>
      </div>
      
      {/* Content */}
      <div className="p-6 space-y-4">
        <div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">{model.title}</h3>
          <p className="text-gray-600 text-sm leading-relaxed">{model.description}</p>
        </div>
        
        {/* Accuracy Badge */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Zap className="w-4 h-4 text-yellow-500" />
            <span className="text-sm font-medium text-gray-700">
              {model.accuracy} Accuracy
            </span>
          </div>
          {model.status === 'available' && (
            <ChevronRight className="w-5 h-5 text-gray-400" />
          )}
        </div>
        
        {/* Features */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-gray-700">Key Features:</h4>
          <div className="flex flex-wrap gap-2">
            {model.features.slice(0, 2).map((feature, index) => (
              <span
                key={index}
                className="bg-gray-100 text-gray-700 px-2 py-1 rounded-md text-xs font-medium"
              >
                {feature}
              </span>
            ))}
            {model.features.length > 2 && (
              <span className="bg-gray-100 text-gray-500 px-2 py-1 rounded-md text-xs">
                +{model.features.length - 2} more
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );

  const ModelsSkeleton = () => (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center space-y-6 max-w-md mx-auto p-8"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="w-20 h-20 bg-gradient-to-br from-blue-500 to-teal-500 rounded-full flex items-center justify-center mx-auto"
        >
          <Brain className="w-10 h-10 text-white" />
        </motion.div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Select an AI Model</h2>
          <p className="text-gray-600">
            Choose from our collection of advanced machine learning models for marine data analysis
          </p>
        </div>
        <motion.button
          onClick={() => setSelectedModel(null)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-gradient-to-r from-blue-500 to-teal-500 text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
        >
          Browse Models
        </motion.button>
      </motion.div>
    </div>
  );

  // Render selected model
  if (selectedModel) {
    const model = aiModels.find(m => m.id === selectedModel);
    const ModelComponent = model?.component;
    
    if (ModelComponent) {
      return (
        <div>
          {/* Back Button */}
          <div className="bg-white border-b border-gray-200 px-6 py-4">
            <button
              onClick={() => setSelectedModel(null)}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              <ChevronRight className="w-4 h-4 rotate-180" />
              <span>Back to Models</span>
            </button>
          </div>
          <ModelComponent />
        </div>
      );
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-blue-900 via-blue-800 to-teal-700 text-white"
      >
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="text-center space-y-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-block p-4 bg-white/10 rounded-full backdrop-blur-sm"
            >
              <Brain className="w-16 h-16 text-cyan-300" />
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-6xl font-bold leading-tight"
            >
              AI-Powered
              <span className="block bg-gradient-to-r from-cyan-300 to-teal-300 bg-clip-text text-transparent">
                Marine Intelligence
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-xl md:text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed"
            >
              Harness the power of artificial intelligence to analyze marine ecosystems, 
              classify species, predict environmental changes, and unlock ocean mysteries with unprecedented accuracy.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap justify-center gap-8 pt-8"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-300">6</div>
                <div className="text-blue-200">AI Models</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-300">94%</div>
                <div className="text-blue-200">Avg. Accuracy</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-300">1M+</div>
                <div className="text-blue-200">Data Points</div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Models Grid Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Choose Your AI Model
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Select from our suite of specialized machine learning models, 
            each designed to solve specific marine research and conservation challenges.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {aiModels.map((model, index) => (
            <motion.div
              key={model.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <ModelCard model={model} />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Call to Action */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-teal-600 to-blue-600 text-white py-16"
      >
        <div className="max-w-4xl mx-auto text-center px-6 space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to Explore Marine AI?
          </h2>
          <p className="text-xl text-blue-100">
            Start with our eDNA Species Classification model and discover the power of AI in marine research.
          </p>
          <motion.button
            onClick={() => setSelectedModel('edna-classification')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Try eDNA Classification
          </motion.button>
        </div>
      </motion.section>
    </div>
  );
};

export default ModelsAI;