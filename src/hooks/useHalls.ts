import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Hall } from '../types';

export function useHalls() {
  const [halls, setHalls] = useState<Hall[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHalls();
  }, []);

  const fetchHalls = async () => {
    try {
      const { data, error } = await supabase
        .from('halls')
        .select('*')
        .eq('available', true)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setHalls(data || []);
    } catch (error) {
      console.error('Error fetching halls:', error);
    } finally {
      setLoading(false);
    }
  };

  const createHall = async (hallData: Omit<Hall, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      const { data, error } = await supabase
        .from('halls')
        .insert([hallData])
        .select()
        .single();

      if (error) throw error;
      setHalls(prev => [data, ...prev]);
      return data;
    } catch (error) {
      console.error('Error creating hall:', error);
      throw error;
    }
  };

  const updateHall = async (id: string, updates: Partial<Hall>) => {
    try {
      const { data, error } = await supabase
        .from('halls')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      setHalls(prev => prev.map(hall => hall.id === id ? data : hall));
      return data;
    } catch (error) {
      console.error('Error updating hall:', error);
      throw error;
    }
  };

  return { halls, loading, fetchHalls, createHall, updateHall };
}