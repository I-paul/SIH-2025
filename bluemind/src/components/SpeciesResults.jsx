// Species Results Display Component
import { motion } from "framer-motion";
import { Eye, MapPin, Info, Download } from "lucide-react";
import { useState } from "react";

const SpeciesCard = ({ species, onViewMap, onViewDetails }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }}
      className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm"
    >
      {/* Species Image */}
      <div className="h-48 bg-gradient-to-br from-blue-400 to-teal-500 relative overflow-hidden">
        {species.image ? (
          <img 
            src={species.image} 
            alt={species.commonName}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-white text-6xl opacity-50">🐠</div>
          </div>
        )}
        
        {/* Abundance Badge */}
        <div className="absolute top-3 right-3">
          <div className={`
            px-3 py-1 rounded-full text-xs font-bold text-white
            ${species.abundance > 70 ? 'bg-green-500' : 
              species.abundance > 40 ? 'bg-yellow-500' : 'bg-red-500'}
          `}>
            {species.abundance}% Abundance
          </div>
        </div>
      </div>
      
      {/* Species Info */}
      <div className="p-4 space-y-3">
        <div>
          <h3 className="text-lg font-bold text-gray-800">{species.commonName}</h3>
          <p className="text-sm italic text-gray-600">{species.scientificName}</p>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <MapPin className="w-4 h-4" />
            <span>{species.habitat}</span>
          </div>
          
          {species.coordinates && (
            <div className="text-xs text-gray-500">
              Lat: {species.coordinates.latitude}°, Lng: {species.coordinates.longitude}°
            </div>
          )}
        </div>
        
        {/* Action Buttons */}
        <div className="flex space-x-2 pt-2">
          <motion.button
            onClick={() => onViewMap(species)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-1 flex items-center justify-center space-x-2 bg-blue-500 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors"
          >
            <MapPin className="w-4 h-4" />
            <span>View Map</span>
          </motion.button>
          
          <motion.button
            onClick={() => onViewDetails(species)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center justify-center px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
          >
            <Info className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

const SpeciesResults = ({ results, isLoading, onViewMap, onViewDetails, onExport }) => {
  const [sortBy, setSortBy] = useState('abundance');
  const [filterBy, setFilterBy] = useState('all');

  if (isLoading) {
    return (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-800">Processing Results...</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-gray-200 animate-pulse rounded-xl h-80" />
          ))}
        </div>
      </div>
    );
  }

  if (!results || results.length === 0) {
    return (
      <div className="text-center py-12 bg-gray-50 rounded-xl">
        <div className="text-6xl mb-4">🔬</div>
        <h3 className="text-lg font-semibold text-gray-700 mb-2">No Results Yet</h3>
        <p className="text-gray-500">Upload an eDNA dataset to see species classification results</p>
      </div>
    );
  }

  const sortedResults = [...results].sort((a, b) => {
    if (sortBy === 'abundance') return b.abundance - a.abundance;
    if (sortBy === 'name') return a.commonName.localeCompare(b.commonName);
    return 0;
  });

  const filteredResults = sortedResults.filter(species => {
    if (filterBy === 'all') return true;
    if (filterBy === 'high') return species.abundance > 70;
    if (filterBy === 'medium') return species.abundance > 40 && species.abundance <= 70;
    if (filterBy === 'low') return species.abundance <= 40;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Results Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h3 className="text-lg font-semibold text-gray-800">
            Classification Results ({filteredResults.length} species found)
          </h3>
          <p className="text-gray-600">eDNA analysis completed successfully</p>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* Sort Controls */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
          >
            <option value="abundance">Sort by Abundance</option>
            <option value="name">Sort by Name</option>
          </select>
          
          {/* Filter Controls */}
          <select
            value={filterBy}
            onChange={(e) => setFilterBy(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
          >
            <option value="all">All Species</option>
            <option value="high">High Abundance (&gt;70%)</option>
            <option value="medium">Medium Abundance (40-70%)</option>
            <option value="low">Low Abundance (&lt;40%)</option>
          </select>
          
          {/* Export Button */}
          <motion.button
            onClick={onExport}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-2 bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-600 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Export</span>
          </motion.button>
        </div>
      </div>
      
      {/* Species Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {filteredResults.map((species, index) => (
          <motion.div
            key={species.scientificName}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
          >
            <SpeciesCard
              species={species}
              onViewMap={onViewMap}
              onViewDetails={onViewDetails}
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default SpeciesResults;