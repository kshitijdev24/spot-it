import React from 'react';
// Note: If you are using framer-motion v11 or older, change 'framer-motion' to 'framer-motion'
import { motion } from 'framer-motion';
import { Heart, Users, TreePine, Droplet, ArrowRight } from 'lucide-react';

export function DonationSection() {
  const causes = [
    {
      icon: TreePine,
      title: 'Plant Trees',
      description: 'Help us plant 10,000 trees this year',
      progress: 75,
      raised: '$7,500',
      goal: '$10,000',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Droplet,
      title: 'Ocean Cleanup',
      description: 'Remove plastic from our oceans',
      progress: 60,
      raised: '$12,000',
      goal: '$20,000',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Users,
      title: 'Community Programs',
      description: 'Education and awareness initiatives',
      progress: 85,
      raised: '$17,000',
      goal: '$20,000',
      color: 'from-purple-500 to-pink-500',
    },
  ];

  return (
    <section id="donation" className="py-20 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block bg-pink-100 text-pink-700 px-4 py-1 rounded-full mb-4">
            Make an Impact
          </div>
          <h2 className="text-gray-900 mb-4 text-3xl font-bold">
            Support Environmental Causes
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Your contributions help fund vital environmental projects and create lasting change for our planet
          </p>
        </motion.div>

        {/* Featured Causes */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {causes.map((cause, index) => (
            <motion.div
              key={cause.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-gray-100"
            >
              <div className={`h-2 bg-gradient-to-r ${cause.color}`} />
              
              <div className="p-6">
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${cause.color} mb-4`}>
                  <cause.icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="text-gray-900 mb-2 text-xl font-semibold">{cause.title}</h3>
                <p className="text-gray-600 mb-4">{cause.description}</p>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-gray-600 mb-2 text-sm font-medium">
                    <span>{cause.raised}</span>
                    <span>{cause.goal}</span>
                  </div>
                  <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${cause.progress}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.2 }}
                      className={`h-full bg-gradient-to-r ${cause.color}`}
                    />
                  </div>
                  <div className="text-gray-600 mt-1 text-sm font-medium">{cause.progress}% funded</div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full bg-gradient-to-r ${cause.color} text-white py-2 rounded-lg flex items-center justify-center gap-2 hover:shadow-lg transition-shadow font-medium`}
                >
                  <Heart className="w-4 h-4" />
                  Donate Now
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Impact Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-8 md:p-12 text-white"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-white mb-4 text-2xl font-bold">Your Impact Matters</h3>
              <p className="text-emerald-50 mb-6">
                Join thousands of donors who are making a real difference in environmental conservation. 
                Every contribution, no matter the size, helps create a sustainable future.
              </p>
              <div className="grid grid-cols-3 gap-6">
                <div>
                  <div className="text-white mb-1 text-2xl font-bold">25K+</div>
                  <div className="text-emerald-100 text-sm">Donors</div>
                </div>
                <div>
                  <div className="text-white mb-1 text-2xl font-bold">$2M+</div>
                  <div className="text-emerald-100 text-sm">Raised</div>
                </div>
                <div>
                  <div className="text-white mb-1 text-2xl font-bold">50+</div>
                  <div className="text-emerald-100 text-sm">Projects</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-emerald-600 px-8 py-4 rounded-lg flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-shadow font-bold"
              >
                <Heart className="w-5 h-5" />
                Make a One-Time Donation
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-emerald-500 text-white px-8 py-4 rounded-lg flex items-center justify-center gap-2 hover:bg-emerald-400 transition-colors font-medium"
              >
                Become a Monthly Supporter
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}