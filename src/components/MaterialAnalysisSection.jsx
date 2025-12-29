import React from 'react';
// Note: If using framer-motion v11 or older, change 'framer-motion' to 'framer-motion'
import { motion } from 'framer-motion';
import { Scan, Camera, Upload, CheckCircle, AlertCircle, Info } from 'lucide-react';

export function MaterialAnalysisSection() {
  const materials = [
    { name: 'Plastic (PET)', recyclable: true, category: 'High Priority' },
    { name: 'Aluminum Cans', recyclable: true, category: 'High Value' },
    { name: 'Paper & Cardboard', recyclable: true, category: 'Common' },
    { name: 'Glass Bottles', recyclable: true, category: 'Accepted' },
  ];

  return (
    <section id="analysis" className="py-20 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block bg-blue-100 text-blue-700 px-4 py-1 rounded-full mb-4 text-sm font-medium">
            AI-Powered Technology
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Smart Material Analysis
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Upload or scan items to instantly identify materials and get recycling instructions
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Upload Interface */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Upload Area */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-dashed border-blue-300 rounded-2xl p-12 text-center cursor-pointer transition-all hover:border-blue-500"
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full shadow-lg mb-4"
              >
                <Scan className="w-10 h-10 text-blue-600" />
              </motion.div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Scan or Upload Material</h3>
              <p className="text-gray-600 mb-6">
                Take a photo or upload an image for instant analysis
              </p>
              <div className="flex items-center justify-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg flex items-center gap-2 font-medium shadow-md hover:bg-blue-700 transition-colors"
                >
                  <Camera className="w-5 h-5" />
                  Take Photo
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-blue-600 px-6 py-2 rounded-lg border-2 border-blue-600 flex items-center gap-2 font-medium hover:bg-blue-50 transition-colors"
                >
                  <Upload className="w-5 h-5" />
                  Upload
                </motion.button>
              </div>
            </motion.div>

            {/* Analysis Results */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-green-100 p-2 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Analysis Complete</h3>
              </div>
              <div className="space-y-3">
                {materials.map((material, index) => (
                  <motion.div
                    key={material.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100"
                  >
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-emerald-500" />
                      <div>
                        <div className="text-gray-900 font-medium">{material.name}</div>
                        <div className="text-xs text-gray-500">{material.category}</div>
                      </div>
                    </div>
                    <div className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-semibold">
                      Recyclable
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right - Features */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h3 className="text-2xl font-bold text-gray-900">
              How Material Analysis Works
            </h3>
            
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="flex gap-4"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md">
                  1
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-1">Capture or Upload</h4>
                  <p className="text-gray-600 leading-relaxed">
                    Take a photo of your item or upload an existing image from your device
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex gap-4"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-cyan-500 to-teal-500 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md">
                  2
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-1">AI Analysis</h4>
                  <p className="text-gray-600 leading-relaxed">
                    Our advanced AI identifies materials and determines recyclability instantly
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="flex gap-4"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md">
                  3
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-1">Get Instructions</h4>
                  <p className="text-gray-600 leading-relaxed">
                    Receive detailed recycling instructions and find nearby collection points
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Info Card */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex gap-3">
              <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-blue-900 font-semibold mb-1">Pro Tip</h4>
                <p className="text-blue-700 text-sm">
                  For best results, ensure good lighting and capture the entire item including any labels or markings
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}