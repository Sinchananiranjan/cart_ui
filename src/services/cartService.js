const MOCK_DELAY = 800; // Simulated network delay in ms

// Initial mock data
let mockCartItems = [
  {
    id: '1',
    title: 'Wireless Noise Cancelling Headphones',
    price: 299.99,
    quantity: 1,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: '2',
    title: 'Minimalist Mechanical Keyboard',
    price: 129.50,
    quantity: 2,
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: '3',
    title: 'Ergonomic Optical Mouse',
    price: 79.00,
    quantity: 1,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?q=80&w=600&auto=format&fit=crop'
  }
];

export const getCartItems = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve([...mockCartItems]);
    }, MOCK_DELAY);
  });
};

export const updateCartItem = (id, quantity) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      mockCartItems = mockCartItems.map(item =>
        item.id === id ? { ...item, quantity } : item
      );
      resolve([...mockCartItems]);
    }, MOCK_DELAY);
  });
};

export const removeCartItem = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      mockCartItems = mockCartItems.filter(item => item.id !== id);
      resolve([...mockCartItems]);
    }, MOCK_DELAY);
  });
};
