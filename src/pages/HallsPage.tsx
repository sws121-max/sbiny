import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useHalls } from '../hooks/useHalls';
import { HallCard } from '../components/HallCard';
import { Search, Users } from 'lucide-react';

export function HallsPage() {
  const { halls, loading } = useHalls();
  const [searchTerm, setSearchTerm] = useState('');
  const [capacityFilter, setCapacityFilter] = useState<number | null>(null);

  const filteredHalls = halls.filter(hall => {
    const matchesSearch = hall.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         hall.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCapacity = !capacityFilter || hall.capacity >= capacityFilter;
    return matchesSearch && matchesCapacity;
  });

  if (loading) {
    return (
      <div className="pt-16 min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-gray-200 rounded-xl h-96 animate-pulse" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Event Halls</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Host memorable events in our elegant halls with world-class facilities
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col md:flex-row gap-4 mb-8"
        >
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search halls..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <div className="flex items-center space-x-4">
            <Users className="w-4 h-4 text-gray-500" />
            <select
              value={capacityFilter || ''}
              onChange={(e) => setCapacityFilter(e.target.value ? Number(e.target.value) : null)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="">All Capacities</option>
              <option value="50">50+ Guests</option>
              <option value="100">100+ Guests</option>
              <option value="200">200+ Guests</option>
            </select>
          </div>
        </motion.div>

        {/* Results Count */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-gray-600 mb-6"
        >
          Showing {filteredHalls.length} of {halls.length} halls
        </motion.p>

        {/* Halls Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredHalls.map((hall, index) => (
            <HallCard key={hall.id} hall={hall} index={index} />
          ))}
        </div>

        {filteredHalls.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-gray-500 text-lg">No halls found matching your criteria.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}