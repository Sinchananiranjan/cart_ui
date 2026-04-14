import React, { createContext, useState, useEffect, useRef } from 'react';
import { getCartItems, updateCartItem, removeCartItem } from '../services/cartService';

export const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Pending updates for debounce
  const pendingUpdates = useRef({});
  const updateTimeoutRef = useRef(null);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getCartItems();
      setItems(data);
    } catch (err) {
      setError('Failed to load cart items.');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateQuantity = async (id, newQuantity) => {
    // Optimistic UI update
    setItems(current => 
      current.map(item => item.id === id ? { ...item, quantity: newQuantity } : item)
    );

    // Track pending update for this item
    pendingUpdates.current[id] = newQuantity;

    // Clear previous timeout
    if (updateTimeoutRef.current) {
      clearTimeout(updateTimeoutRef.current);
    }

    // Set new debounce timeout
    updateTimeoutRef.current = setTimeout(async () => {
      try {
        const idToUpdate = id;
        const qtyToUpdate = pendingUpdates.current[id];
        delete pendingUpdates.current[id];
        
        // Network request conceptually happens here for the debounced quantity
        await updateCartItem(idToUpdate, qtyToUpdate);
      } catch (err) {
        // Rollback on failure could be implemented here
        setError('Failed to update item quantity.');
      }
    }, 500); // 500ms debounce
  };

  const handleRemoveItem = async (id) => {
    // Optimistic UI update
    setItems(current => current.filter(item => item.id !== id));
    
    // Clear pending updates for this item if any
    if (pendingUpdates.current[id]) {
      delete pendingUpdates.current[id];
    }

    try {
      await removeCartItem(id);
    } catch (err) {
      setError('Failed to remove item.');
      // Ideally refetch items here on failure to sync state
      fetchItems();
    }
  };

  // Derived state
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const taxRate = 0.08; // 8% mock tax
  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  const value = {
    items,
    loading,
    error,
    subtotal,
    tax,
    total,
    updateQuantity: handleUpdateQuantity,
    removeItem: handleRemoveItem,
    retry: fetchItems
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
