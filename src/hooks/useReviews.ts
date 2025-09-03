import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Review } from '../types';

export function useReviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .eq('verified', true)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setReviews(data || []);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    } finally {
      setLoading(false);
    }
  };

  const createReview = async (reviewData: Omit<Review, 'id' | 'created_at'>) => {
    try {
      const { data, error } = await supabase
        .from('reviews')
        .insert([reviewData])
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error creating review:', error);
      throw error;
    }
  };

  const verifyReview = async (id: string) => {
    try {
      const { data, error } = await supabase
        .from('reviews')
        .update({ verified: true })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      setReviews(prev => prev.map(review => review.id === id ? data : review));
      return data;
    } catch (error) {
      console.error('Error verifying review:', error);
      throw error;
    }
  };

  return { reviews, loading, fetchReviews, createReview, verifyReview };
}