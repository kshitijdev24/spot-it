import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Clock, CheckCircle } from 'lucide-react';

export function SpotsMapSection() {
  const spots = [
    { name: 'Central Park Collection', distance: '0.5 km', status: 'Open', time: '8:00 AM - 6:00 PM' },
    { name: 'Metro Station Hub', distance: '1.2 km', status: 'Open', time: '7:00 AM - 8:00 PM' },
    { name: 'Community Center', distance: '2.1 km', status: 'Open', time: '9:00 AM - 5:00 PM' },
    { name: 'Shopping Mall Point', distance: '3.5 km', status: 'Busy', time: '10:00 AM - 9:00 PM' },
  ];

  return (
    <section id="spotsmap" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Map Preview */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative bg-gradient-to-br from-emerald-100 to-teal-100 rounded-2xl p-8 h-[500px]">
              {/* Mock map interface */}
              <div className="absolute inset-8 bg-white/50 backdrop-blur-sm rounded-xl border-2 border-emerald-200 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-emerald-600 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Interactive Map</h3>
                  <p className="text-gray-600">Discover collection spots near you</p>
                </div>
              </div>

              {/* Floating location markers */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute top-16 right-16 bg-emerald-500 p-3 rounded-full shadow-lg"
              >
                <MapPin className="w-5 h-5 text-white" />
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="absolute bottom-24 left-16 bg-teal-500 p-3 rounded-full shadow-lg"
              >
                <MapPin className="w-5 h-5 text-white" />
              </motion.div>
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute top-32 left-24 bg-cyan-500 p-3 rounded-full shadow-lg"
              >
                <MapPin className="w-5 h-5 text-white" />
              </motion.div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="inline-block bg-teal-100 text-teal-700 px-4 py-1 rounded-full mb-4 text-sm font-medium">
              Location Services
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Find Collection Spots Nearby
            </h2>
            <p className="text-lg text-gray-600">
              Our interactive map helps you locate the nearest recycling collection points, 
              complete with real-time availability and operating hours.
            </p>

            {/* Spots List */}
            <div className="space-y-4">
              {spots.map((spot, index) => (
                <motion.div
                  key={spot.name}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 4 }}
                  className="bg-gradient-to-r from-gray-50 to-white p-4 rounded-xl border border-gray-200 hover:border-teal-300 transition-all cursor-pointer shadow-sm hover:shadow-md"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-semibold text-gray-900">{spot.name}</h4>
                        {spot.status === 'Open' && (
                          <CheckCircle className="w-4 h-4 text-emerald-500" />
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Navigation className="w-4 h-4" />
                          <span>{spot.distance}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{spot.time}</span>
                        </div>
                      </div>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                      spot.status === 'Open' ? 'bg-emerald-100 text-emerald-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {spot.status}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-8 py-3 rounded-lg shadow-lg flex items-center gap-2 font-medium"
            >
              <Navigation className="w-5 h-5" />
              Open Full Map
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default SpotsMapSection;