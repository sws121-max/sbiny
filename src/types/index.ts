export interface Room {
  id: string;
  name: string;
  type: 'AC' | 'Non-AC';
  price: number;
  description: string;
  images: string[];
  amenities: string[];
  available: boolean;
  capacity: number;
  size: string;
  created_at: string;
  updated_at: string;
}

export interface Hall {
  id: string;
  name: string;
  price: number;
  description: string;
  images: string[];
  capacity: number;
  amenities: string[];
  available: boolean;
  size: string;
  created_at: string;
  updated_at: string;
}

export interface Booking {
  id: string;
  user_id: string;
  room_id?: string;
  hall_id?: string;
  type: 'room' | 'hall';
  check_in: string;
  check_out: string;
  guests: number;
  total_amount: number;
  payment_status: 'pending' | 'completed' | 'failed';
  payment_id?: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  status: 'confirmed' | 'cancelled' | 'completed';
  created_at: string;
  updated_at: string;
}

export interface Review {
  id: string;
  booking_id: string;
  customer_name: string;
  rating: number;
  comment: string;
  images?: string[];
  created_at: string;
  verified: boolean;
}

export interface User {
  id: string;
  email: string;
  full_name: string;
  phone?: string;
  role: 'customer' | 'admin';
  created_at: string;
}

export interface Analytics {
  totalBookings: number;
  totalRevenue: number;
  averageRating: number;
  occupancyRate: number;
  monthlyBookings: { month: string; bookings: number; revenue: number }[];
  roomTypeBookings: { type: string; count: number }[];
  customerAcquisition: { month: string; customers: number }[];
}