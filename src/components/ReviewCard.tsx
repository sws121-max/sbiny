import React from 'react';
import { motion } from 'framer-motion';
import { Review } from '../types';
import { Star, Verified } from 'lucide-react';

interface ReviewCardProps {
  review: Review;
  index: number;
}

export function ReviewCard({ review, index }: ReviewCardProps) {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
            {review.customer_name.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h4 className="font-semibold text-gray-900">{review.customer_name}</h4>
              {review.verified && (
                <Verified className="w-4 h-4 text-blue-500" />
              )}
            </div>
            <div className="flex items-center space-x-1">
              {renderStars(review.rating)}
            </div>
          </div>
        </div>
        <span className="text-sm text-gray-500">
          {new Date(review.created_at).toLocaleDateString()}
        </span>
      </div>

      <p className="text-gray-700 mb-4">{review.comment}</p>

      {review.images && review.images.length > 0 && (
        <div className="flex space-x-2 overflow-x-auto">
          {review.images.map((image, imgIndex) => (
            <motion.img
              key={imgIndex}
              src={image}
              alt={`Review image ${imgIndex + 1}`}
              className="w-16 h-16 object-cover rounded-lg cursor-pointer"
              whileHover={{ scale: 1.1 }}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
}