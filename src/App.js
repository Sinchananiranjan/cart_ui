import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import CartPage from './pages/CartPage';
import { CartProvider } from './context/CartContext';

function App() {
  return (
    <CartProvider>
      <div className="App font-sans antialiased text-gray-900">
        {/* Simplified Header for demonstration */}
        <header className="bg-white shadow-[0_1px_3px_0_rgba(0,0,0,0.1)] sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl leading-none">E</span>
              </div>
              <span className="font-bold text-xl tracking-tight text-gray-900">CommerceUI</span>
            </div>
          </div>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<Navigate to="/cart" replace />} />
            <Route path="/cart" element={<CartPage />} />
          </Routes>
        </main>
      </div>
    </CartProvider>
  );
}

export default App;
