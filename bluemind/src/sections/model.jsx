// Main eDNA Classification Model Component
import { useState, Suspense } from "react";
import { motion } from "framer-motion";
import { Dna, Play, RotateCcw, Brain, Cpu, Database, Zap, TrendingUp, Eye, Layers, Globe } from "lucide-react";
import AIModelBase from "../components/AIModelBase";
import FileUpload from "../components/FileUpload";
import SpeciesResults from "../components/SpeciesResults";
import MapView from "../components/MapView";
import SpeciesDetails from "../components/SpeciesDetails";

// CSS-based AI Visualization (no Three.js)
const AIModelViz = () => {
  return (
    <div className="relative w-full h-96 flex items-center justify-center">
      <div className="relative">
        {/* Central Core */}
        <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-teal-500 rounded-full flex items-center justify-center animate-pulse-glow">
          <Brain className="w-10 h-10 text-white" />
        </div>
        
        {/* Neural Network Nodes */}
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i / 8) * Math.PI * 2;
          const radius = 100;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          
          return (
            <div
              key={i}
              className="absolute w-8 h-8 bg-gradient-to-r from-orange-400 to-yellow-400 rounded-lg animate-float"
              style={{
                left: '50%',
                top: '50%',
                transform: `translate(${x - 16}px, ${y - 16}px)`,
                animationDelay: `${i * 0.2}s`
              }}
            />
          );
        })}
        
        {/* Outer Ring */}
        <div className="absolute inset-0 border-4 border-purple-400 rounded-full w-60 h-60 -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 opacity-60 animate-spin" style={{animationDuration: '20s'}}></div>
        
        {/* Floating Particles */}
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={`particle-${i}`}
            className="absolute w-2 h-2 bg-white rounded-full opacity-80 animate-bounce"
            style={{
              left: `${20 + Math.random() * 60}%`,
              top: `${20 + Math.random() * 60}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>
    </div>
  );
};

const ModelCard = ({ model, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className={`group relative bg-gradient-to-br from-white via-gray-50 to-blue-50 rounded-3xl p-8 border border-gray-200 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 ${
        isHovered ? 'ring-4 ring-blue-300 ring-opacity-50' : ''
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ animationDelay: `${index * 200}ms` }}
    >
      {/* Icon */}
      <div className="relative mb-6">
        <div className={`w-20 h-20 rounded-2xl flex items-center justify-center transition-all duration-300 ${
          isHovered 
            ? 'bg-gradient-to-br from-blue-500 to-teal-500 scale-110' 
            : 'bg-gradient-to-br from-blue-400 to-teal-400'
        } shadow-lg`}>
          <model.icon className="w-10 h-10 text-white" />
        </div>
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full flex items-center justify-center">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
        </div>
      </div>

      {/* Content */}
      <h3 className="text-2xl font-bold text-gray-800 mb-4">{model.title}</h3>
      <p className="text-gray-600 mb-6 leading-relaxed">{model.description}</p>

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white/70 rounded-xl p-3">
          <div className="text-sm text-gray-600 font-medium">Accuracy</div>
          <div className="text-2xl font-bold text-blue-600">{model.accuracy}</div>
        </div>
        <div className="bg-white/70 rounded-xl p-3">
          <div className="text-sm text-gray-600 font-medium">Speed</div>
          <div className="text-2xl font-bold text-teal-600">{model.speed}</div>
        </div>
      </div>

      {/* Features */}
      <div className="space-y-2 mb-6">
        {model.features.map((feature, idx) => (
          <div key={idx} className="flex items-center text-sm text-gray-600">
            <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-teal-400 rounded-full mr-3"></div>
            {feature}
          </div>
        ))}
      </div>

      {/* Action Button */}
      <button className="w-full bg-gradient-to-r from-blue-600 to-teal-600 text-white py-4 rounded-2xl font-bold hover:from-blue-700 hover:to-teal-700 transition-all duration-300 transform group-hover:scale-105">
        Deploy Model
      </button>

      {/* Hover Overlay */}
      {isHovered && (
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-teal-500/10 rounded-3xl pointer-events-none"></div>
      )}
    </div>
  );
};

const Model = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const models = [
    {
      id: 1,
      title: 'Species Classification AI',
      description: 'Advanced deep learning model for identifying marine species from visual and genetic data with unprecedented accuracy.',
      icon: Eye,
      accuracy: '98.7%',
      speed: '45ms',
      category: 'classification',
      features: ['Real-time processing', 'Multi-modal input', '500+ species', 'Transfer learning']
    },
    {
      id: 2,
      title: 'Ocean Health Predictor',
      description: 'Predictive analytics model that forecasts marine ecosystem health using satellite data and environmental sensors.',
      icon: TrendingUp,
      accuracy: '94.2%',
      speed: '120ms',
      category: 'prediction',
      features: ['Climate integration', 'Multi-year forecasting', 'Risk assessment', 'Alert system']
    },
    {
      id: 3,
      title: 'Habitat Mapping Engine',
      description: 'AI-powered system for mapping and analyzing marine habitats using bathymetric and biological data.',
      icon: Globe,
      accuracy: '96.1%',
      speed: '200ms',
      category: 'mapping',
      features: ['3D visualization', 'Change detection', 'Biodiversity analysis', 'Conservation planning']
    },
    {
      id: 4,
      title: 'Migration Pattern AI',
      description: 'Sophisticated model tracking and predicting marine species migration patterns using telemetry data.',
      icon: Layers,
      accuracy: '92.8%',
      speed: '85ms',
      category: 'tracking',
      features: ['GPS integration', 'Seasonal analysis', 'Route optimization', 'Behavioral insights']
    }
  ];

  const categories = [
    { id: 'all', label: 'All Models', count: models.length },
    { id: 'classification', label: 'Classification', count: models.filter(m => m.category === 'classification').length },
    { id: 'prediction', label: 'Prediction', count: models.filter(m => m.category === 'prediction').length },
    { id: 'mapping', label: 'Mapping', count: models.filter(m => m.category === 'mapping').length },
    { id: 'tracking', label: 'Tracking', count: models.filter(m => m.category === 'tracking').length },
  ];

  const filteredModels = selectedCategory === 'all' 
    ? models 
    : models.filter(model => model.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
            AI-Powered eDNA Species Classification
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Upload your environmental DNA dataset and let our advanced machine learning model 
            identify and classify marine species with detailed habitat and location information.
          </p>
        </motion.div>

        {/* Main Model Interface */}
        <AIModelBase
          title="eDNA Species Classifier"
          description="Environmental DNA analysis for marine biodiversity assessment"
          icon={Dna}
          isLoading={isProcessing}
          className="max-w-4xl mx-auto"
        >
          <div className="space-y-8">
            {/* File Upload Section */}
            <FileUpload
              onFileSelect={setUploadedFile}
              acceptedTypes=".csv,.txt,.xlsx,.fasta,.fastq"
              maxSize={50}
              title="Upload eDNA Dataset"
              description="Upload your environmental DNA sequences (FASTA, FASTQ, XLSX   or CSV format)"
              isLoading={isProcessing}
            />

            {/* Processing Controls */}
            {uploadedFile && !results && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-center space-x-4"
              >
                <motion.button
                  onClick={processFile}
                  disabled={isProcessing}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-teal-500 text-white px-8 py-3 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Play className="w-5 h-5" />
                  <span>{isProcessing ? 'Processing...' : 'Start Classification'}</span>
                </motion.button>
              </motion.div>
            )}

            {/* Reset Button */}
            {(uploadedFile || results) && (
              <div className="flex justify-center">
                <motion.button
                  onClick={resetModel}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center space-x-2 bg-gray-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-600 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset</span>
                </motion.button>
              </div>
            )}
          </div>
        </AIModelBase>

        {/* Results Section */}
        {(results || isProcessing) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-7xl mx-auto"
          >
            <SpeciesResults
              results={results}
              isLoading={isProcessing}
              onViewMap={handleViewMap}
              onViewDetails={handleViewDetails}
              onExport={handleExport}
            />
          </motion.div>
        )}

        {/* Map Modal */}
        <MapView
          species={selectedSpeciesForMap}
          isOpen={showMap}
          onClose={() => setShowMap(false)}
        />

        {/* Details Modal */}
        <SpeciesDetails
          species={selectedSpeciesForDetails}
          isOpen={showDetails}
          onClose={() => setShowDetails(false)}
        />

        {/* Enhanced AI Models Section */}
        <section className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50">
          <div className="container mx-auto px-6">
            {/* Header with CSS Animation */}
            <div className="text-center mb-20">
              <div className="relative mb-12">
                <AIModelViz />
              </div>

              <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-50 to-teal-50 rounded-full border border-blue-200 mb-8">
                <Brain className="w-5 h-5 text-blue-600 mr-2" />
                <span className="text-blue-700 font-semibold">AI-Powered Marine Intelligence</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-black mb-8 bg-gradient-to-r from-blue-900 via-blue-700 to-teal-600 bg-clip-text text-transparent">
                AI Models
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
                Deploy cutting-edge machine learning models designed specifically for marine research and conservation. 
                Each model is trained on massive datasets and optimized for real-world applications.
              </p>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-4 mb-16">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-6 py-3 rounded-2xl font-semibold transition-all duration-300 flex items-center space-x-2 ${
                    selectedCategory === category.id
                      ? 'bg-gradient-to-r from-blue-600 to-teal-600 text-white shadow-lg transform scale-105'
                      : 'bg-white text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-teal-50 hover:text-blue-700 border border-gray-200'
                  }`}
                >
                  <span>{category.label}</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                    selectedCategory === category.id
                      ? 'bg-white/20 text-white'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {category.count}
                  </span>
                </button>
              ))}
            </div>

            {/* Models Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
              {filteredModels.map((model, index) => (
                <ModelCard key={model.id} model={model} index={index} />
              ))}
            </div>

            {/* CTA Section */}
            <div className="mt-20 text-center">
              <div className="bg-gradient-to-r from-blue-600 to-teal-600 rounded-3xl p-12 text-white">
                <Cpu className="w-16 h-16 mx-auto mb-6" />
                <h3 className="text-3xl font-bold mb-4">Need Custom AI Solutions?</h3>
                <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                  Our team can develop specialized machine learning models tailored to your specific marine research needs.
                </p>
                <button className="bg-white text-blue-600 px-10 py-4 rounded-2xl font-bold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
                  Contact AI Team
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default EDNAClassificationModel;