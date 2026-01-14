import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { getFavorites, addFavorite as addFavoriteAPI, removeFavorite as removeFavoriteAPI } from '../services/api';

// Initial state
const initialState = {
  favorites: [],
  currentRecommendations: [],
  currentVibeProfile: null,
  moodHistory: [],
  loading: false,
  error: null,
};

// Action types
const ActionTypes = {
  SET_FAVORITES: 'SET_FAVORITES',
  ADD_FAVORITE: 'ADD_FAVORITE',
  REMOVE_FAVORITE: 'REMOVE_FAVORITE',
  SET_RECOMMENDATIONS: 'SET_RECOMMENDATIONS',
  SET_VIBE_PROFILE: 'SET_VIBE_PROFILE',
  SET_MOOD_HISTORY: 'SET_MOOD_HISTORY',
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  CLEAR_ERROR: 'CLEAR_ERROR',
};

// Reducer
function appReducer(state, action) {
  switch (action.type) {
    case ActionTypes.SET_FAVORITES:
      return { ...state, favorites: action.payload };
    
    case ActionTypes.ADD_FAVORITE:
      return { ...state, favorites: [...state.favorites, action.payload] };
    
    case ActionTypes.REMOVE_FAVORITE:
      return {
        ...state,
        favorites: state.favorites.filter((fav) => fav.id !== action.payload),
      };
    
    case ActionTypes.SET_RECOMMENDATIONS:
      return { ...state, currentRecommendations: action.payload };
    
    case ActionTypes.SET_VIBE_PROFILE:
      return { ...state, currentVibeProfile: action.payload };
    
    case ActionTypes.SET_MOOD_HISTORY:
      return { ...state, moodHistory: action.payload };
    
    case ActionTypes.SET_LOADING:
      return { ...state, loading: action.payload };
    
    case ActionTypes.SET_ERROR:
      return { ...state, error: action.payload, loading: false };
    
    case ActionTypes.CLEAR_ERROR:
      return { ...state, error: null };
    
    default:
      return state;
  }
}

// Create context
const AppContext = createContext();

// Provider component
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load favorites on mount
  useEffect(() => {
    loadFavorites();
  }, []);

  // Load favorites from API
  const loadFavorites = async () => {
    try {
      const data = await getFavorites();
      dispatch({ type: ActionTypes.SET_FAVORITES, payload: data.favorites || [] });
    } catch (error) {
      console.error('Failed to load favorites:', error);
    }
  };

  // Add favorite
  const addFavorite = async (track) => {
    try {
      dispatch({ type: ActionTypes.SET_LOADING, payload: true });
      await addFavoriteAPI(track);
      dispatch({ type: ActionTypes.ADD_FAVORITE, payload: track });
      dispatch({ type: ActionTypes.SET_LOADING, payload: false });
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to add favorite';
      dispatch({ type: ActionTypes.SET_ERROR, payload: message });
      return { success: false, error: message };
    }
  };

  // Remove favorite
  const removeFavorite = async (trackId) => {
    try {
      dispatch({ type: ActionTypes.SET_LOADING, payload: true });
      await removeFavoriteAPI(trackId);
      dispatch({ type: ActionTypes.REMOVE_FAVORITE, payload: trackId });
      dispatch({ type: ActionTypes.SET_LOADING, payload: false });
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to remove favorite';
      dispatch({ type: ActionTypes.SET_ERROR, payload: message });
      return { success: false, error: message };
    }
  };

  // Check if track is favorited
  const isFavorite = (trackId) => {
    return state.favorites.some((fav) => fav.id === trackId);
  };

  // Set recommendations
  const setRecommendations = (recommendations, vibeProfile) => {
    dispatch({ type: ActionTypes.SET_RECOMMENDATIONS, payload: recommendations });
    dispatch({ type: ActionTypes.SET_VIBE_PROFILE, payload: vibeProfile });
  };

  // Set mood history
  const setMoodHistory = (history) => {
    dispatch({ type: ActionTypes.SET_MOOD_HISTORY, payload: history });
  };

  // Clear error
  const clearError = () => {
    dispatch({ type: ActionTypes.CLEAR_ERROR });
  };

  const value = {
    ...state,
    addFavorite,
    removeFavorite,
    isFavorite,
    setRecommendations,
    setMoodHistory,
    clearError,
    loadFavorites,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// Custom hook to use the context
export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

export default AppContext;
