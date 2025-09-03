import React from 'react';
import { motion } from 'framer-motion';
import { useBookings } from '../../hooks/useBookings';
import { useRooms } from '../../hooks/useRooms';
import { useHalls } from '../../hooks/useHalls';
import { useReviews } from '../../hooks/useReviews';
import { 
  TrendingUp, 
  Users, 
  Star, 
  DollarSign,
  Calendar,
  Home,
  Building
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { startOfMonth, endOfMonth, format, eachMonthOfInterval, subMonths } from 'date-fns';

export function AdminDashboard() {
  const { bookings } = useBookings();
  const { rooms } = useRooms();
  const { halls } = useHalls();
  const { reviews } = useReviews();

  // Calculate analytics
  const totalBookings = bookings.length;
  const totalRevenue = bookings
    .filter(b => b.payment_status === 'completed')
    .reduce((sum, b) => sum + Number(b.total_amount), 0);
  const averageRating = reviews.length > 0 
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length 
    : 0;
  const occupancyRate = ((bookings.filter(b => b.status === 'confirmed').length / (rooms.length + halls.length)) * 100);

  // Monthly booking data
  const last6Months = eachMonthOfInterval({
    start: subMonths(new Date(), 5),
    end: new Date()
  });

  const monthlyData = last6Months.map(month => {
    const monthBookings = bookings.filter(booking => {
      const bookingDate = new Date(booking.created_at);
      return bookingDate >= startOfMonth(month) && bookingDate <= endOfMonth(month);
    });
    
    const monthRevenue = monthBookings
      .filter(b => b.payment_status === 'completed')
      .reduce((sum, b) => sum + Number(b.total_amount), 0);

    return {
      month: format(month, 'MMM'),
      bookings: monthBookings.length,
      revenue: monthRevenue
    };
  });

  // Room type distribution
  const roomBookings = bookings.filter(b => b.type === 'room');
  const hallBookings = bookings.filter(b => b.type === 'hall');
  
  const bookingTypeData = [
    { name: 'Rooms', value: roomBookings.length, color: '#3B82F6' },
    { name: 'Halls', value: hallBookings.length, color: '#8B5CF6' }
  ];

  // Rating distribution
  const ratingData = [1, 2, 3, 4, 5].map(rating => ({
    rating: `${rating} Star`,
    count: reviews.filter(r => r.rating === rating).length
  }));

  const stats = [
    {
      name: 'Total Revenue',
      value: `₹${totalRevenue.toLocaleString('en-IN')}`,
      icon: DollarSign,
      color: 'text-green-600',
      bg: 'bg-green-100'
    },
    {
      name: 'Total Bookings',
      value: totalBookings,
      icon: Calendar,
      color: 'text-blue-600',
      bg: 'bg-blue-100'
    },
    {
      name: 'Average Rating',
      value: averageRating.toFixed(1),
      icon: Star,
      color: 'text-yellow-600',
      bg: 'bg-yellow-100'
    },
    {
      name: 'Occupancy Rate',
      value: `${occupancyRate.toFixed(1)}%`,
      icon: TrendingUp,
      color: 'text-purple-600',
      bg: 'bg-purple-100'
    }
  ];

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome to Hotel Infinity Admin Panel</p>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-full ${stat.bg}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Monthly Bookings & Revenue */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Monthly Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value, name) => [
                name === 'revenue' ? `₹${Number(value).toLocaleString('en-IN')}` : value,
                name === 'revenue' ? 'Revenue' : 'Bookings'
              ]} />
              <Legend />
              <Line type="monotone" dataKey="bookings" stroke="#3B82F6" strokeWidth={3} />
              <Line type="monotone" dataKey="revenue" stroke="#10B981" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Booking Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Booking Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={bookingTypeData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {bookingTypeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Rating Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Rating Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={ratingData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="rating" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#FBBF24" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Quick Actions</h3>
          <div className="space-y-4">
            <Link to="/admin/rooms">
              <motion.button
                whileHover={{ scale: 1.02 }}
                className="w-full px-4 py-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors flex items-center space-x-3"
              >
                <Home className="w-5 h-5" />
                <span>Manage Rooms</span>
              </motion.button>
            </Link>
            <Link to="/admin/halls">
              <motion.button
                whileHover={{ scale: 1.02 }}
                className="w-full px-4 py-3 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors flex items-center space-x-3"
              >
                <Building className="w-5 h-5" />
                <span>Manage Halls</span>
              </motion.button>
            </Link>
            <Link to="/admin/bookings">
              <motion.button
                whileHover={{ scale: 1.02 }}
                className="w-full px-4 py-3 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors flex items-center space-x-3"
              >
                <Calendar className="w-5 h-5" />
                <span>View Bookings</span>
              </motion.button>
            </Link>
            <Link to="/admin/reviews">
              <motion.button
                whileHover={{ scale: 1.02 }}
                className="w-full px-4 py-3 bg-yellow-50 text-yellow-700 rounded-lg hover:bg-yellow-100 transition-colors flex items-center space-x-3"
              >
                <Star className="w-5 h-5" />
                <span>Manage Reviews</span>
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}