import React from 'react';
// Note: If using Framer Motion v11 or older, change 'framer-motion' to 'framer-motion'
import { motion } from 'framer-motion';
import { MapPin, Store, ScanLine, Heart, Globe, TrendingUp } from 'lucide-react';

export function Features() {
  const features = [
    {
      icon: Store,
      title: 'Verified Vendors',
      description: 'Connect with trusted recycling vendors in your area',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: MapPin,
      title: 'Interactive Map',
      description: 'Find collection points and drop-off locations nearby',
      color: 'from-teal-500 to-cyan-500',
    },
    {
      icon: ScanLine,
      title: 'Material Analysis',
      description: 'AI-powered identification of recyclable materials',
      color: 'from-cyan-500 to-blue-500',
    },
    {
      icon: Heart,
      title: 'Easy Donations',
      description: 'Support environmental causes with simple contributions',
      color: 'from-blue-500 to-indigo-500',
    },
    {
      icon: Globe,
      title: 'Global Impact',
      description: 'Track your contribution to worldwide sustainability',
      color: 'from-indigo-500 to-purple-500',
    },
    {
      icon: TrendingUp,
      title: 'Earn Rewards',
      description: 'Get incentives for your recycling activities',
      color: 'from-purple-500 to-pink-500',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block bg-emerald-100 text-emerald-700 px-4 py-1 rounded-full mb-4 text-sm font-medium">
            Features
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Everything You Need to Make a Difference
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Comprehensive tools and features designed to simplify recycling and maximize your environmental impact
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border border-gray-100 hover:border-emerald-200 hover:shadow-xl transition-all"
            >
              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${feature.color} mb-4 shadow-sm`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}