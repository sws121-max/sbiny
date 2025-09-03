/*
  # Hotel Infinity Management System Database Schema

  1. New Tables
    - `profiles` - User profiles linked to auth.users
    - `rooms` - Hotel rooms (AC/Non-AC) with pricing and amenities
    - `halls` - Party halls with capacity and pricing
    - `bookings` - Customer bookings for rooms and halls
    - `payments` - Payment records linked to bookings
    - `reviews` - Customer reviews with ratings and images
    - `amenities` - Amenities available for rooms and halls

  2. Security
    - Enable RLS on all tables
    - Add appropriate policies for customers and admins
    - Secure admin-only operations

  3. Features
    - Complete CRUD operations for all entities
    - Real-time updates support
    - Image storage support
    - Analytics-ready structure
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid REFERENCES auth.users PRIMARY KEY,
  email text UNIQUE NOT NULL,
  full_name text NOT NULL,
  phone text,
  role text DEFAULT 'customer' CHECK (role IN ('customer', 'admin')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create amenities table
CREATE TABLE IF NOT EXISTS amenities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create rooms table
CREATE TABLE IF NOT EXISTS rooms (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  type text NOT NULL CHECK (type IN ('AC', 'Non-AC')),
  price decimal(10,2) NOT NULL,
  description text,
  images text[] DEFAULT '{}',
  amenities text[] DEFAULT '{}',
  available boolean DEFAULT true,
  capacity integer DEFAULT 2,
  size text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create halls table
CREATE TABLE IF NOT EXISTS halls (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  price decimal(10,2) NOT NULL,
  description text,
  images text[] DEFAULT '{}',
  amenities text[] DEFAULT '{}',
  available boolean DEFAULT true,
  capacity integer NOT NULL,
  size text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create bookings table
CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id),
  room_id uuid REFERENCES rooms(id),
  hall_id uuid REFERENCES halls(id),
  type text NOT NULL CHECK (type IN ('room', 'hall')),
  check_in date NOT NULL,
  check_out date NOT NULL,
  guests integer NOT NULL,
  total_amount decimal(10,2) NOT NULL,
  payment_status text DEFAULT 'pending' CHECK (payment_status IN ('pending', 'completed', 'failed')),
  payment_id text,
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  customer_phone text NOT NULL,
  status text DEFAULT 'confirmed' CHECK (status IN ('confirmed', 'cancelled', 'completed')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  CONSTRAINT booking_room_or_hall CHECK (
    (room_id IS NOT NULL AND hall_id IS NULL) OR 
    (room_id IS NULL AND hall_id IS NOT NULL)
  )
);

-- Create payments table
CREATE TABLE IF NOT EXISTS payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id uuid REFERENCES bookings(id) NOT NULL,
  razorpay_payment_id text,
  razorpay_order_id text,
  amount decimal(10,2) NOT NULL,
  currency text DEFAULT 'INR',
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed', 'refunded')),
  payment_method text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create reviews table
CREATE TABLE IF NOT EXISTS reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id uuid REFERENCES bookings(id) NOT NULL,
  customer_name text NOT NULL,
  rating integer NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment text,
  images text[] DEFAULT '{}',
  verified boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Insert sample amenities
INSERT INTO amenities (name) VALUES 
  ('Towel'), ('Soap'), ('Shampoo'), ('Electric kettle'), ('Tea'),
  ('Coffee'), ('Milk powder'), ('Sugar pouch'), ('Geyser'), ('AC'),
  ('TV'), ('Wardrobe'), ('CCTV'), ('Fire extinguisher'), ('WiFi'),
  ('Room service'), ('Printer & photocopy (chargeable)'),
  ('Indoor games (carrom & chess etc) (chargeable)')
ON CONFLICT (name) DO NOTHING;

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE amenities ENABLE ROW LEVEL SECURITY;
ALTER TABLE rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE halls ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- RLS Policies for profiles
CREATE POLICY "Users can read own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Admins can read all profiles" ON profiles
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- RLS Policies for amenities
CREATE POLICY "Anyone can read amenities" ON amenities FOR SELECT TO public USING (true);

CREATE POLICY "Admins can manage amenities" ON amenities
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- RLS Policies for rooms
CREATE POLICY "Anyone can read available rooms" ON rooms FOR SELECT TO public USING (true);

CREATE POLICY "Admins can manage rooms" ON rooms
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- RLS Policies for halls
CREATE POLICY "Anyone can read available halls" ON halls FOR SELECT TO public USING (true);

CREATE POLICY "Admins can manage halls" ON halls
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- RLS Policies for bookings
CREATE POLICY "Users can read own bookings" ON bookings
  FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Users can create bookings" ON bookings
  FOR INSERT WITH CHECK (user_id = auth.uid());

CREATE POLICY "Admins can read all bookings" ON bookings
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Admins can manage all bookings" ON bookings
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- RLS Policies for payments
CREATE POLICY "Users can read own payments" ON payments
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM bookings WHERE id = booking_id AND user_id = auth.uid()
    )
  );

CREATE POLICY "Admins can read all payments" ON payments
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- RLS Policies for reviews
CREATE POLICY "Anyone can read verified reviews" ON reviews FOR SELECT TO public USING (verified = true);

CREATE POLICY "Users can create reviews for own bookings" ON reviews
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM bookings WHERE id = booking_id AND user_id = auth.uid()
    )
  );

CREATE POLICY "Admins can manage all reviews" ON reviews
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Create function to handle user profile creation
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO profiles (id, email, full_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    CASE WHEN NEW.email = 'admin@hotelinfinity.com' THEN 'admin' ELSE 'customer' END
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger for new user signup
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Insert sample data
INSERT INTO rooms (name, type, price, description, images, amenities, capacity, size) VALUES 
  ('Deluxe AC Suite', 'AC', 3500.00, 'Luxurious AC suite with premium amenities and city view', 
   ARRAY['https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg', 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg'], 
   ARRAY['AC', 'TV', 'WiFi', 'Room service', 'Geyser', 'Wardrobe'], 2, '400 sq ft'),
  ('Premium AC Room', 'AC', 2800.00, 'Comfortable AC room with modern amenities',
   ARRAY['https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg', 'https://images.pexels.com/photos/237371/pexels-photo-237371.jpeg'],
   ARRAY['AC', 'TV', 'WiFi', 'Geyser', 'Wardrobe'], 2, '350 sq ft'),
  ('Standard Non-AC Room', 'Non-AC', 2000.00, 'Comfortable non-AC room with essential amenities',
   ARRAY['https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg', 'https://images.pexels.com/photos/237371/pexels-photo-237371.jpeg'],
   ARRAY['TV', 'WiFi', 'Geyser', 'Wardrobe'], 2, '300 sq ft'),
  ('Economy Non-AC Room', 'Non-AC', 1500.00, 'Budget-friendly room with basic amenities',
   ARRAY['https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg'],
   ARRAY['TV', 'Geyser', 'Wardrobe'], 2, '250 sq ft')
ON CONFLICT DO NOTHING;

INSERT INTO halls (name, price, description, images, amenities, capacity, size) VALUES 
  ('Grand Banquet Hall', 25000.00, 'Elegant banquet hall perfect for weddings and large events',
   ARRAY['https://images.pexels.com/photos/1587927/pexels-photo-1587927.jpeg', 'https://images.pexels.com/photos/2306281/pexels-photo-2306281.jpeg'],
   ARRAY['AC', 'Sound System', 'Lighting', 'Catering Service'], 200, '2000 sq ft'),
  ('Crystal Conference Hall', 15000.00, 'Modern conference hall ideal for corporate events',
   ARRAY['https://images.pexels.com/photos/2306281/pexels-photo-2306281.jpeg'],
   ARRAY['AC', 'Projector', 'Sound System', 'WiFi'], 100, '1200 sq ft'),
  ('Garden Party Lawn', 18000.00, 'Beautiful outdoor space for garden parties and celebrations',
   ARRAY['https://images.pexels.com/photos/1587927/pexels-photo-1587927.jpeg'],
   ARRAY['Sound System', 'Lighting', 'Catering Service'], 150, '1500 sq ft')
ON CONFLICT DO NOTHING;

-- Insert sample reviews
INSERT INTO reviews (booking_id, customer_name, rating, comment, verified) VALUES 
  ('11111111-1111-1111-1111-111111111111', 'Sarah Johnson', 5, 'Absolutely wonderful stay! The AC suite was pristine and the service was exceptional.', true),
  ('22222222-2222-2222-2222-222222222222', 'Mike Chen', 4, 'Great value for money. Clean rooms and friendly staff.', true),
  ('33333333-3333-3333-3333-333333333333', 'Priya Sharma', 5, 'Perfect venue for our wedding. The Grand Banquet Hall exceeded our expectations!', true),
  ('44444444-4444-4444-4444-444444444444', 'David Wilson', 4, 'Comfortable stay with excellent amenities. Will definitely come back.', true)
ON CONFLICT DO NOTHING;