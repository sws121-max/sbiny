import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { BookingForm } from '../components/BookingForm';
import { useRooms } from '../hooks/useRooms';
import { useHalls } from '../hooks/useHalls';
import { Room, Hall } from '../types';
import { ArrowLeft, Star, IndianRupee } from 'lucide-react';

export function BookingPage() {
  const { type, id } = useParams<{ type: 'room' | 'hall'; id: string }>();
  const navigate = useNavigate();
  const { rooms } = useRooms();
  const { halls } = useHalls();
  const [item, setItem] = useState<Room | Hall | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (type === 'room' && id) {
      const room = rooms.find(r => r.id === id);
      setItem(room || null);
    } else if (type === 'hall' && id) {
      const hall = halls.find(h => h.id === id);
      setItem(hall || null);
    }
  }, [type, id, rooms, halls]);

  const handleBookingSuccess = () => {
    navigate('/bookings');
  };

  if (!item) {
    return (
      <div className="pt-16 min-h-screen bg-gray-50 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <p className="text-gray-500 text-lg">Loading...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </motion.button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Item Details */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="relative h-80 rounded-xl overflow-hidden">
              <img
                src={item.images[currentImageIndex]}
                alt={item.name}
                className="w-full h-full object-cover"
              />
              {item.images.length > 1 && (
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {item.images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-3 h-3 rounded-full transition-colors ${
                        index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>

            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{item.name}</h1>
              <p className="text-gray-600 mb-4">{item.description}</p>

              <div className="flex items-center space-x-1 mb-6">
                <IndianRupee className="w-6 h-6 text-green-600" />
                <span className="text-3xl font-bold text-gray-900">
                  {item.price.toLocaleString('en-IN')}
                </span>
                <span className="text-gray-500">
                  /{type === 'room' ? 'night' : 'event'}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Amenities</h3>
                <div className="grid grid-cols-2 gap-2">
                  {item.amenities.map((amenity) => (
                    <span
                      key={amenity}
                      className="px-3 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex justify-center"
          >
            <BookingForm
              item={item}
              type={type!}
              onSuccess={handleBookingSuccess}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}