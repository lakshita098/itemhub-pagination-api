import { useState, useEffect, useMemo, useCallback } from 'react';
import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'https://paginated-api-backend.onrender.com';

/**
 * Custom React Hook mapping parameterized API interactions targeting products
 * Features debouncing, abort controllers, and automated sorting compilation matrices
 * @param {Object} params - Query arguments 
 * @param {number} params.page - Required page tracking index
 * @param {number} params.limit - Item capacity per fetch block
 * @param {string} params.search - Flexible matching search queries
 * @param {string} params.category - Exact target filter mapping
 * @param {string} params.sortBy - Selected targeting row (name, price or rating)
 * @param {string} params.order - Sequence direction bounds (asc/desc)
 * @returns {Object} Data states, metrics, flags and error logging parameters 
 */
export function useItems({ page = 1, limit = 10, search = '', category = '', sortBy = 'name', order = 'asc' }) {
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: limit,
    hasNextPage: false,
    hasPrevPage: false,
    nextPage: null,
    prevPage: null
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Debounced search state
  const [debouncedSearch, setDebouncedSearch] = useState(search);

  // 300ms debounce specifically for the search param
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);

    return () => {
      clearTimeout(handler);
    };
  }, [search]);

  // Build the query string using useMemo, skipping empty values
  const queryParams = useMemo(() => {
    const params = new URLSearchParams();
    
    if (page) params.append('page', page);
    if (limit) params.append('limit', limit);
    if (debouncedSearch) params.append('search', debouncedSearch);
    if (category) params.append('category', category);
    if (sortBy) params.append('sortBy', sortBy);
    if (order) params.append('order', order);
    
    return params.toString();
  }, [page, limit, debouncedSearch, category, sortBy, order]);

  // Fetch logic wrapped in useCallback
  const fetchItems = useCallback(async (signal) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${BASE_URL}/api/items?${queryParams}`, { signal });
      const { data, pagination: resPagination } = response.data;
      
      setItems(data);
      setPagination(resPagination);
    } catch (err) {
      if (!axios.isCancel(err)) {
        setError(err.response?.data?.message || err.message || 'An error occurred while fetching items');
      }
    } finally {
      // Do not set loading false here if the request was cancelled
      // because the new request is already handling loading state
    }
  }, [queryParams]);

  useEffect(() => {
    const controller = new AbortController();
    
    fetchItems(controller.signal).then(() => {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }).catch(() => {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    });

    return () => {
      controller.abort();
    };
  }, [fetchItems]);

  return { items, pagination, loading, error };
}
