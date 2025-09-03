import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';
import { useBookings } from '../hooks/useBookings';
import { Room, Hall } from '../types';
import { Calendar, User, Phone, Mail, Users, CreditCard } from 'lucide-react';
import toast from 'react-hot-toast';

interface BookingFormProps {
  item: Room | Hall;
  type: 'room' | 'hall';
  onSuccess: () => void;
}

interface FormData {
  checkIn: string;
  checkOut: string;
  guests: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
}

export function BookingForm({ item, type, onSuccess }: BookingFormProps) {
  const { user } = useAuth();
  const { createBooking } = useBookings();
  const [loading, setLoading] = useState(false);
  const [showPayment, setShowPayment] = useState(false);

  const { register, handleSubmit, watch, formState: { errors } } = useForm<FormData>();

  const checkInDate = watch('checkIn');
  const checkOutDate = watch('checkOut');
  const guests = watch('guests') || 1;

  const calculateTotal = () => {
    if (type === 'hall') return item.price;
    
    if (!checkInDate || !checkOutDate) return 0;
    const nights = Math.ceil(
      (new Date(checkOutDate).getTime() - new Date(checkInDate).getTime()) / (1000 * 60 * 60 * 24)
    );
    return Math.max(1, nights) * item.price;
  };

  const onSubmit = async (data: FormData) => {
    if (!user) {
      toast.error('Please sign in to make a booking');
      return;
    }

    setLoading(true);
    try {
      const totalAmount = calculateTotal();
      
      const bookingData = {
        user_id: user.id,
        [type === 'room' ? 'room_id' : 'hall_id']: item.id,
        type,
        check_in: data.checkIn,
        check_out: data.checkOut,
        guests: data.guests,
        total_amount: totalAmount,
        customer_name: data.customerName,
        customer_email: data.customerEmail,
        customer_phone: data.customerPhone,
        payment_status: 'pending' as const,
        status: 'confirmed' as const,
      };

      const booking = await createBooking(bookingData);
      
      // Here you would integrate with Razorpay
      // For now, we'll simulate successful payment
      setTimeout(() => {
        toast.success('Booking confirmed! Payment successful.');
        onSuccess();
      }, 2000);
      
    } catch (error) {
      console.error('Error creating booking:', error);
      toast.error('Failed to create booking. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-xl shadow-2xl p-8 max-w-md w-full"
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Book {item.name}</h2>
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>Total: ₹{calculateTotal().toLocaleString('en-IN')}</span>
          {type === 'room' && checkInDate && checkOutDate && (
            <span>
              {Math.max(1, Math.ceil(
                (new Date(checkOutDate).getTime() - new Date(checkInDate).getTime()) / (1000 * 60 * 60 * 24)
              ))} nights
            </span>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <Calendar className="w-4 h-4 inline mr-1" />
              Check-in
            </label>
            <input
              type="date"
              {...register('checkIn', { required: 'Check-in date is required' })}
              min={new Date().toISOString().split('T')[0]}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            {errors.checkIn && (
              <p className="text-red-500 text-xs mt-1">{errors.checkIn.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <Calendar className="w-4 h-4 inline mr-1" />
              Check-out
            </label>
            <input
              type="date"
              {...register('checkOut', { required: 'Check-out date is required' })}
              min={checkInDate || new Date().toISOString().split('T')[0]}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            {errors.checkOut && (
              <p className="text-red-500 text-xs mt-1">{errors.checkOut.message}</p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            <Users className="w-4 h-4 inline mr-1" />
            Number of Guests
          </label>
          <input
            type="number"
            {...register('guests', { 
              required: 'Number of guests is required',
              min: { value: 1, message: 'At least 1 guest required' },
              max: { value: item.capacity, message: `Maximum ${item.capacity} guests allowed` }
            })}
            min="1"
            max={item.capacity}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.guests && (
            <p className="text-red-500 text-xs mt-1">{errors.guests.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            <User className="w-4 h-4 inline mr-1" />
            Full Name
          </label>
          <input
            type="text"
            {...register('customerName', { required: 'Name is required' })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.customerName && (
            <p className="text-red-500 text-xs mt-1">{errors.customerName.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            <Mail className="w-4 h-4 inline mr-1" />
            Email
          </label>
          <input
            type="email"
            {...register('customerEmail', { 
              required: 'Email is required',
              pattern: {
                value: /\S+@\S+\.\S+/,
                message: 'Invalid email address'
              }
            })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.customerEmail && (
            <p className="text-red-500 text-xs mt-1">{errors.customerEmail.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            <Phone className="w-4 h-4 inline mr-1" />
            Phone Number
          </label>
          <input
            type="tel"
            {...register('customerPhone', { required: 'Phone number is required' })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.customerPhone && (
            <p className="text-red-500 text-xs mt-1">{errors.customerPhone.message}</p>
          )}
        </div>

        <motion.button
          type="submit"
          disabled={loading}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
        >
          <CreditCard className="w-5 h-5" />
          <span>
            {loading ? 'Processing...' : `Pay ₹${calculateTotal().toLocaleString('en-IN')}`}
          </span>
        </motion.button>
      </form>
    </motion.div>
  );
}