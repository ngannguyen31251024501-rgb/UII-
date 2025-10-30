import { useState, useEffect } from 'react';

const MAX_RECENT_SEARCHES = 15;
const STORAGE_KEY = 'uii-recent-searches';

export function useRecentSearches() {
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setRecentSearches(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Failed to load recent searches:', error);
    }
  }, []);

  // Save to localStorage whenever searches change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(recentSearches));
    } catch (error) {
      console.error('Failed to save recent searches:', error);
    }
  }, [recentSearches]);

  const addSearch = (query: string) => {
    const trimmedQuery = query.trim();
    if (!trimmedQuery) return;

    setRecentSearches(prev => {
      // Remove if already exists (to move to top)
      const filtered = prev.filter(s => s.toLowerCase() !== trimmedQuery.toLowerCase());
      // Add to beginning and limit array size
      return [trimmedQuery, ...filtered].slice(0, MAX_RECENT_SEARCHES);
    });
  };

  const deleteSearch = (query: string) => {
    setRecentSearches(prev => prev.filter(s => s !== query));
  };

  const clearAllSearches = () => {
    setRecentSearches([]);
  };

  return {
    recentSearches,
    addSearch,
    deleteSearch,
    clearAllSearches,
  };
}
