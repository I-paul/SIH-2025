// File Upload Component - Reusable for all AI models
import { motion } from "framer-motion";
import { Upload, File, X, Check } from "lucide-react";
import { useState, useRef } from "react";

const FileUpload = ({ 
  onFileSelect, 
  acceptedTypes = ".csv,.txt,.fasta", 
  maxSize = 10, // MB
  title = "Upload Dataset",
  description = "Drag and drop your file here or click to browse",
  isLoading = false 
}) => {
  const [dragOver, setDragOver] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    handleFileSelection(files[0]);
  };

  const handleFileSelection = (file) => {
    if (!file) return;
    
    // Validate file size
    if (file.size > maxSize * 1024 * 1024) {
      alert(`File size must be less than ${maxSize}MB`);
      return;
    }
    
    setUploadedFile(file);
    onFileSelect(file);
  };

  const removeFile = () => {
    setUploadedFile(null);
    onFileSelect(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
      
      {!uploadedFile ? (
        <motion.div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`
            border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-300
            ${dragOver 
              ? 'border-purple-500 bg-purple-50' 
              : 'border-gray-300 hover:border-purple-400 hover:bg-gray-50'
            }
            ${isLoading ? 'pointer-events-none opacity-50' : ''}
          `}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
        >
          <motion.div
            animate={{ y: dragOver ? -5 : 0 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col items-center space-y-4"
          >
            <div className={`p-4 rounded-full ${dragOver ? 'bg-purple-500' : 'bg-gray-200'}`}>
              <Upload className={`w-8 h-8 ${dragOver ? 'text-white' : 'text-gray-500'}`} />
            </div>
            <div>
              <p className="text-lg font-medium text-gray-700">{description}</p>
              <p className="text-sm text-gray-500 mt-1">
                Supported formats: {acceptedTypes} (Max {maxSize}MB)
              </p>
            </div>
          </motion.div>
          
          <input
            ref={fileInputRef}
            type="file"
            accept={acceptedTypes}
            onChange={(e) => handleFileSelection(e.target.files[0])}
            className="hidden"
          />
        </motion.div>
      ) : (
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center justify-between"
        >
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Check className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="font-medium text-green-800">{uploadedFile.name}</p>
              <p className="text-sm text-green-600">
                {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          </div>
          <button
            onClick={removeFile}
            className="p-2 hover:bg-green-100 rounded-lg transition-colors"
            disabled={isLoading}
          >
            <X className="w-5 h-5 text-green-600" />
          </button>
        </motion.div>
      )}
    </div>
  );
};

export default FileUpload;