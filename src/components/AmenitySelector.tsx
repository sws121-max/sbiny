import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, X, Plus } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface AmenitySelectorProps {
  selectedAmenities: string[];
  onChange: (amenities: string[]) => void;
}

export function AmenitySelector({ selectedAmenities, onChange }: AmenitySelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [availableAmenities, setAvailableAmenities] = useState<string[]>([]);
  const [customAmenity, setCustomAmenity] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);

  useEffect(() => {
    fetchAmenities();
  }, []);

  const fetchAmenities = async () => {
    try {
      const { data, error } = await supabase
        .from('amenities')
        .select('name')
        .order('name');

      if (error) throw error;
      setAvailableAmenities(data.map(item => item.name));
    } catch (error) {
      console.error('Error fetching amenities:', error);
    }
  };

  const toggleAmenity = (amenity: string) => {
    if (selectedAmenities.includes(amenity)) {
      onChange(selectedAmenities.filter(a => a !== amenity));
    } else {
      onChange([...selectedAmenities, amenity]);
    }
  };

  const addCustomAmenity = async () => {
    if (!customAmenity.trim()) return;

    try {
      // Add to database
      const { error } = await supabase
        .from('amenities')
        .insert([{ name: customAmenity.trim() }]);

      if (error && !error.message.includes('duplicate')) {
        throw error;
      }

      // Add to local state
      if (!availableAmenities.includes(customAmenity.trim())) {
        setAvailableAmenities(prev => [...prev, customAmenity.trim()]);
      }
      
      // Add to selected amenities
      if (!selectedAmenities.includes(customAmenity.trim())) {
        onChange([...selectedAmenities, customAmenity.trim()]);
      }

      setCustomAmenity('');
      setShowCustomInput(false);
    } catch (error) {
      console.error('Error adding custom amenity:', error);
    }
  };

  const removeAmenity = (amenity: string) => {
    onChange(selectedAmenities.filter(a => a !== amenity));
  };

  return (
    <div className="relative">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Amenities
      </label>
      
      {/* Selected Amenities */}
      <div className="flex flex-wrap gap-2 mb-2">
        {selectedAmenities.map((amenity) => (
          <motion.span
            key={amenity}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
          >
            {amenity}
            <button
              type="button"
              onClick={() => removeAmenity(amenity)}
              className="ml-2 text-blue-600 hover:text-blue-800"
            >
              <X className="w-3 h-3" />
            </button>
          </motion.span>
        ))}
      </div>

      {/* Dropdown Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-left flex items-center justify-between focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      >
        <span className="text-gray-700">
          {selectedAmenities.length === 0 ? 'Select amenities...' : `${selectedAmenities.length} selected`}
        </span>
        <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto"
          >
            <div className="p-2">
              {availableAmenities.map((amenity) => (
                <button
                  key={amenity}
                  type="button"
                  onClick={() => toggleAmenity(amenity)}
                  className={`w-full text-left px-3 py-2 rounded hover:bg-gray-100 transition-colors ${
                    selectedAmenities.includes(amenity) ? 'bg-blue-50 text-blue-700' : 'text-gray-700'
                  }`}
                >
                  {amenity}
                </button>
              ))}
              
              {/* Custom Amenity Input */}
              <div className="border-t mt-2 pt-2">
                {!showCustomInput ? (
                  <button
                    type="button"
                    onClick={() => setShowCustomInput(true)}
                    className="w-full text-left px-3 py-2 text-blue-600 hover:bg-blue-50 rounded transition-colors flex items-center space-x-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add custom amenity</span>
                  </button>
                ) : (
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={customAmenity}
                      onChange={(e) => setCustomAmenity(e.target.value)}
                      placeholder="Enter custom amenity"
                      className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                      onKeyPress={(e) => e.key === 'Enter' && addCustomAmenity()}
                    />
                    <button
                      type="button"
                      onClick={addCustomAmenity}
                      className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors"
                    >
                      Add
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowCustomInput(false);
                        setCustomAmenity('');
                      }}
                      className="px-2 py-1 text-gray-500 hover:text-gray-700"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}