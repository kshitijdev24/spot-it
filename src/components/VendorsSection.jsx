import React from 'react';
import { motion } from 'framer-motion';
import { Star, MapPin, ArrowRight } from 'lucide-react';

export function VendorsSection() {
  const vendors = [
    {
      name: 'GreenCycle Co.',
      rating: 4.8,
      location: 'Downtown District',
      specialty: 'Electronic Waste',
      image: 'https://images.unsplash.com/photo-1763650287502-72bb711906cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwaW5ub3ZhdGlvbiUyMG1vZGVybnxlbnwxfHx8fDE3NjQzNTczODl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      verified: true,
    },
    {
      name: 'EcoWaste Solutions',
      rating: 4.9,
      location: 'West End',
      specialty: 'Plastic & Metal',
      image: 'https://images.unsplash.com/photo-1605050714263-e8b7d424d945?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWN5Y2xpbmclMjBlbnZpcm9ubWVudCUyMHN1c3RhaW5hYmlsaXR5fGVufDF8fHx8MTc2NDM1NzM4OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      verified: true,
    },
    {
      name: 'Paper Reclaim Hub',
      rating: 4.7,
      location: 'East Side',
      specialty: 'Paper & Cardboard',
      image: 'https://images.unsplash.com/photo-1691849098270-c32749424a76?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBjb2xsYWJvcmF0aW9ufGVufDF8fHx8MTc2NDI1Mzk1MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      verified: true,
    },
  ];

  return (
    <section id="vendors" className="py-20 bg-gradient-to-b from-white to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block bg-emerald-100 text-emerald-700 px-4 py-1 rounded-full mb-4 text-sm font-medium">
            Trusted Partners
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Featured Recycling Vendors
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Connect with verified vendors who are committed to sustainable recycling practices
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {vendors.map((vendor, index) => (
            <motion.div
              key={vendor.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-gray-100"
            >
              <div className="relative h-48 bg-gray-200">
                <img
                  src={vendor.image}
                  alt={vendor.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                {vendor.verified && (
                  <div className="absolute top-4 right-4 bg-emerald-500 text-white px-3 py-1 rounded-full flex items-center gap-1 text-sm font-medium shadow-sm">
                    <Star className="w-3 h-3 fill-current" />
                    <span>Verified</span>
                  </div>
                )}
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{vendor.name}</h3>
                
                <div className="flex items-center gap-2 mb-3 text-sm">
                  <div className="flex items-center gap-1 font-medium">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-gray-900">{vendor.rating}</span>
                  </div>
                  <span className="text-gray-300">•</span>
                  <div className="flex items-center gap-1 text-gray-500">
                    <MapPin className="w-4 h-4" />
                    <span>{vendor.location}</span>
                  </div>
                </div>

                <div className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-lg inline-block mb-6 text-sm font-medium">
                  {vendor.specialty}
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-2.5 rounded-lg flex items-center justify-center gap-2 hover:shadow-lg transition-all font-medium"
                >
                  View Details
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-emerald-600 px-8 py-3 rounded-lg shadow-md border-2 border-emerald-600 hover:bg-emerald-50 transition-colors font-semibold"
          >
            View All Vendors
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

export default VendorsSection;