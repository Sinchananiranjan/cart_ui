import React from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../hooks/useCart';

const CartItem = ({ item }) => {
  const { updateQuantity, removeItem } = useCart();
  
  const handleDecrease = () => {
    if (item.quantity > 1) {
      updateQuantity(item.id, item.quantity - 1);
    }
  };

  const handleIncrease = () => {
    // Arbitrary max cap for demo
    if (item.quantity < 99) {
      updateQuantity(item.id, item.quantity + 1);
    }
  };

  return (
    <li className="flex py-6 sm:py-8 border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors rounded-lg px-2 -mx-2">
      <div className="flex-shrink-0">
        <img
          src={item.image}
          alt={item.title}
          className="w-24 h-24 sm:w-32 sm:h-32 object-cover rounded-md border border-gray-200"
        />
      </div>

      <div className="ml-4 sm:ml-6 flex flex-1 flex-col">
        <div className="flex justify-between w-full">
          <div className="pr-8">
            <h3 className="text-base sm:text-lg font-medium text-gray-900">
              {item.title}
            </h3>
            <p className="mt-1 text-sm text-gray-500">${item.price.toFixed(2)}</p>
          </div>
          <p className="text-base sm:text-lg font-semibold text-gray-900">
            ${(item.price * item.quantity).toFixed(2)}
          </p>
        </div>

        <div className="flex flex-1 items-end justify-between mt-4">
          <div className="flex items-center border border-gray-300 rounded-md bg-white">
            <button
              type="button"
              onClick={handleDecrease}
              disabled={item.quantity <= 1}
              className="p-2 text-gray-600 hover:text-indigo-600 disabled:opacity-50 disabled:hover:text-gray-600 transition-colors"
              aria-label="Decrease quantity"
            >
              <Minus className="w-4 h-4" />
            </button>
            
            <span className="px-4 py-1 text-sm font-medium text-gray-900 border-x border-gray-300 min-w-[3rem] text-center">
              {item.quantity}
            </span>
            
            <button
              type="button"
              onClick={handleIncrease}
              className="p-2 text-gray-600 hover:text-indigo-600 transition-colors"
              aria-label="Increase quantity"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => removeItem(item.id)}
            className="flex items-center text-sm font-medium text-red-500 hover:text-red-700 transition-colors"
          >
            <Trash2 className="w-4 h-4 mr-1" />
            <span className="hidden sm:inline">Remove</span>
          </button>
        </div>
      </div>
    </li>
  );
};

export default CartItem;
