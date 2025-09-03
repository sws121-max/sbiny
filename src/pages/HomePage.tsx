import React from 'react';
import { Hero } from '../components/Hero';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useRooms } from '../hooks/useRooms';
import { useHalls } from '../hooks/useHalls';
import { useReviews } from '../hooks/useReviews';
import { RoomCard } from '../components/RoomCard';
import { HallCard } from '../components/HallCard';
import { ReviewCard } from '../components/ReviewCard';
import { ArrowRight } from 'lucide-react';

export function HomePage() {
  const { rooms, loading: roomsLoading } = useRooms();
  const { halls, loading: hallsLoading } = useHalls();
  const { reviews, loading: reviewsLoading } = useReviews();

  const featuredRooms = rooms.slice(0, 3);
  const featuredHalls = halls.slice(0, 2);
  const featuredReviews = reviews.slice(0, 6);

  return (
    <div className="pt-16">
      <Hero />
      
      {/* Featured Rooms Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Rooms</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover our carefully curated selection of luxury rooms and suites
            </p>
          </motion.div>

          {roomsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="bg-gray-200 rounded-xl h-96 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredRooms.map((room, index) => (
                <RoomCard key={room.id} room={room} index={index} />
              ))}
            </div>
          )}

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/rooms">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="px-8 py-3 bg-blue-600 text-white rounded-full font-semibold flex items-center space-x-2 mx-auto hover:bg-blue-700 transition-colors"
              >
                <span>View All Rooms</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Halls Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Event Halls</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Perfect venues for your special occasions and corporate events
            </p>
          </motion.div>

          {hallsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[...Array(2)].map((_, i) => (
                <div key={i} className="bg-gray-200 rounded-xl h-96 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {featuredHalls.map((hall, index) => (
                <HallCard key={hall.id} hall={hall} index={index} />
              ))}
            </div>
          )}

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/halls">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="px-8 py-3 bg-purple-600 text-white rounded-full font-semibold flex items-center space-x-2 mx-auto hover:bg-purple-700 transition-colors"
              >
                <span>View All Halls</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Guest Reviews</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              What our valued guests say about their experience
            </p>
          </motion.div>

          {reviewsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-gray-200 rounded-xl h-48 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredReviews.map((review, index) => (
                <ReviewCard key={review.id} review={review} index={index} />
              ))}
            </div>
          )}

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/reviews">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="px-8 py-3 bg-yellow-500 text-gray-900 rounded-full font-semibold flex items-center space-x-2 mx-auto hover:bg-yellow-600 transition-colors"
              >
                <span>Read All Reviews</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}