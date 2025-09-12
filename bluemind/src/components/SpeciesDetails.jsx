// Species Details Modal Component
import { motion } from "framer-motion";
import { X, MapPin, Calendar, Beaker, Info } from "lucide-react";

const SpeciesDetails = ({ species, isOpen, onClose }) => {
  if (!isOpen || !species) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
      >
        {/* Header */}
        <div className="relative">
          <div className="h-48 bg-gradient-to-br from-blue-400 to-teal-500 relative overflow-hidden">
            {species.image ? (
              <img 
                src={species.image} 
                alt={species.commonName}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-white text-8xl opacity-50">🐠</div>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </div>
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 text-white rounded-lg transition-colors backdrop-blur-sm"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="absolute bottom-4 left-4 text-white">
            <h2 className="text-2xl font-bold">{species.commonName}</h2>
            <p className="text-lg italic opacity-90">{species.scientificName}</p>
          </div>
        </div>
        
        {/* Content */}
        <div className="p-6 space-y-6 max-h-96 overflow-y-auto">
          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">{species.abundance}%</div>
              <div className="text-sm text-blue-800">Abundance</div>
            </div>
            <div className="bg-green-50 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-green-600">
                {species.coordinates ? 'Located' : 'Unknown'}
              </div>
              <div className="text-sm text-green-800">Status</div>
            </div>
          </div>
          
          {/* Details Sections */}
          <div className="space-y-4">
            {/* Habitat */}
            <div className="border-l-4 border-blue-500 pl-4">
              <div className="flex items-center space-x-2 mb-2">
                <MapPin className="w-5 h-5 text-blue-500" />
                <h3 className="font-semibold text-gray-800">Habitat</h3>
              </div>
              <p className="text-gray-600">{species.habitat}</p>
            </div>
            
            {/* Coordinates */}
            {species.coordinates && (
              <div className="border-l-4 border-green-500 pl-4">
                <div className="flex items-center space-x-2 mb-2">
                  <MapPin className="w-5 h-5 text-green-500" />
                  <h3 className="font-semibold text-gray-800">Location</h3>
                </div>
                <div className="text-gray-600 space-y-1">
                  <div>Latitude: {species.coordinates.latitude}°</div>
                  <div>Longitude: {species.coordinates.longitude}°</div>
                </div>
              </div>
            )}
            
            {/* DNA Info */}
            <div className="border-l-4 border-purple-500 pl-4">
              <div className="flex items-center space-x-2 mb-2">
                <Beaker className="w-5 h-5 text-purple-500" />
                <h3 className="font-semibold text-gray-800">DNA Analysis</h3>
              </div>
              <div className="text-gray-600 space-y-1">
                <div>Confidence Score: {Math.round(species.abundance * 0.95)}%</div>
                <div>Sample Quality: High</div>
                <div>Last Updated: {new Date().toLocaleDateString()}</div>
              </div>
            </div>
            
            {/* Classification */}
            <div className="border-l-4 border-orange-500 pl-4">
              <div className="flex items-center space-x-2 mb-2">
                <Info className="w-5 h-5 text-orange-500" />
                <h3 className="font-semibold text-gray-800">Classification</h3>
              </div>
              <div className="text-gray-600 space-y-1">
                <div>Kingdom: Animalia</div>
                <div>Phylum: Chordata</div>
                <div>Class: Actinopterygii</div>
                <div>Family: Marine Species</div>
              </div>
            </div>
          </div>
          
          {/* Additional Notes */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold text-gray-800 mb-2">Conservation Notes</h3>
            <p className="text-gray-600 text-sm">
              This species has been identified through environmental DNA analysis. 
              Population levels appear {species.abundance > 70 ? 'stable' : species.abundance > 40 ? 'moderate' : 'concerning'} 
              based on current sampling data.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default SpeciesDetails;