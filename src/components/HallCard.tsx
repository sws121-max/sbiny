import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Hall } from '../types';
import { Users, Square, IndianRupee, Calendar } from 'lucide-react';

interface HallCardProps {
  hall: Hall;
  index: number;
}

export function HallCard({ hall, index }: HallCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden group"
    >
      <div className="relative h-64 overflow-hidden">
        <motion.img
          src={hall.images[0]}
          alt={hall.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.6 }}
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">
            Event Hall
          </span>
        </div>
        {!hall.available && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="text-white text-lg font-semibold">Not Available</span>
          </div>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{hall.name}</h3>
        <p className="text-gray-600 mb-4 line-clamp-2">{hall.description}</p>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <span className="flex items-center space-x-1">
              <Users className="w-4 h-4" />
              <span>{hall.capacity} Capacity</span>
            </span>
            <span className="flex items-center space-x-1">
              <Square className="w-4 h-4" />
              <span>{hall.size}</span>
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            <IndianRupee className="w-5 h-5 text-green-600" />
            <span className="text-2xl font-bold text-gray-900">
              {hall.price.toLocaleString('en-IN')}
            </span>
            <span className="text-gray-500">/event</span>
          </div>

          <Link to={`/book/hall/${hall.id}`}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
              disabled={!hall.available}
            >
              <Calendar className="w-4 h-4" />
              <span>{hall.available ? 'Book Event' : 'Unavailable'}</span>
            </motion.button>
          </Link>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {hall.amenities.slice(0, 3).map((amenity) => (
            <span
              key={amenity}
              className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs"
            >
              {amenity}
            </span>
          ))}
          {hall.amenities.length > 3 && (
            <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
              +{hall.amenities.length - 3} more
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}