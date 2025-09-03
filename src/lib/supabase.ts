import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Sample data for development
export const sampleAmenities = [
  'Towel', 'Soap', 'Shampoo', 'Electric kettle', 'Tea', 
  'Coffee', 'Milk powder', 'Sugar pouch', 'Geyser', 'AC', 
  'TV', 'Wardrobe', 'CCTV', 'Fire extinguisher', 'WiFi', 
  'Room service', 'Printer & photocopy (chargeable)', 
  'Indoor games (carrom & chess etc) (chargeable)'
];

// Mock data for development
export const mockRooms = [
  {
    id: '1',
    name: 'Deluxe AC Suite',
    type: 'AC' as const,
    price: 3500,
    description: 'Luxurious AC suite with premium amenities and city view',
    images: [
      'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg',
      'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg'
    ],
    amenities: ['AC', 'TV', 'WiFi', 'Room service', 'Geyser', 'Wardrobe'],
    available: true,
    capacity: 2,
    size: '400 sq ft',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: '2',
    name: 'Standard Non-AC Room',
    type: 'Non-AC' as const,
    price: 2000,
    description: 'Comfortable non-AC room with essential amenities',
    images: [
      'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg',
      'https://images.pexels.com/photos/237371/pexels-photo-237371.jpeg'
    ],
    amenities: ['TV', 'WiFi', 'Geyser', 'Wardrobe'],
    available: true,
    capacity: 2,
    size: '300 sq ft',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

export const mockHalls = [
  {
    id: '1',
    name: 'Grand Banquet Hall',
    price: 25000,
    description: 'Elegant banquet hall perfect for weddings and large events',
    images: [
      'https://images.pexels.com/photos/1587927/pexels-photo-1587927.jpeg',
      'https://images.pexels.com/photos/2306281/pexels-photo-2306281.jpeg'
    ],
    capacity: 200,
    amenities: ['AC', 'Sound System', 'Lighting', 'Catering Service'],
    available: true,
    size: '2000 sq ft',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

export const mockReviews = [
  {
    id: '1',
    booking_id: '1',
    customer_name: 'Sarah Johnson',
    rating: 5,
    comment: 'Absolutely wonderful stay! The AC suite was pristine and the service was exceptional.',
    images: ['https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg'],
    created_at: new Date().toISOString(),
    verified: true
  },
  {
    id: '2',
    booking_id: '2',
    customer_name: 'Mike Chen',
    rating: 4,
    comment: 'Great value for money. Clean rooms and friendly staff.',
    created_at: new Date().toISOString(),
    verified: true
  }
];