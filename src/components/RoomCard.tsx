import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Room } from '../types';
import { Users, Square, IndianRupee, Snowflake, Sun } from 'lucide-react';

interface RoomCardProps {
  room: Room;
  index: number;
}

export function RoomCard({ room, index }: RoomCardProps) {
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
          src={room.images[0]}
          alt={room.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.6 }}
        />
        <div className="absolute top-4 right-4">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
            room.type === 'AC' 
              ? 'bg-blue-100 text-blue-800' 
              : 'bg-orange-100 text-orange-800'
          }`}>
            {room.type === 'AC' ? (
              <span className="flex items-center space-x-1">
                <Snowflake className="w-3 h-3" />
                <span>AC</span>
              </span>
            ) : (
              <span className="flex items-center space-x-1">
                <Sun className="w-3 h-3" />
                <span>Non-AC</span>
              </span>
            )}
          </span>
        </div>
        {!room.available && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="text-white text-lg font-semibold">Not Available</span>
          </div>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{room.name}</h3>
        <p className="text-gray-600 mb-4 line-clamp-2">{room.description}</p>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <span className="flex items-center space-x-1">
              <Users className="w-4 h-4" />
              <span>{room.capacity} Guests</span>
            </span>
            <span className="flex items-center space-x-1">
              <Square className="w-4 h-4" />
              <span>{room.size}</span>
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            <IndianRupee className="w-5 h-5 text-green-600" />
            <span className="text-2xl font-bold text-gray-900">
              {room.price.toLocaleString('en-IN')}
            </span>
            <span className="text-gray-500">/night</span>
          </div>

          <Link to={`/book/room/${room.id}`}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={!room.available}
            >
              {room.available ? 'Book Now' : 'Unavailable'}
            </motion.button>
          </Link>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {room.amenities.slice(0, 3).map((amenity) => (
            <span
              key={amenity}
              className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs"
            >
              {amenity}
            </span>
          ))}
          {room.amenities.length > 3 && (
            <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
              +{room.amenities.length - 3} more
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}