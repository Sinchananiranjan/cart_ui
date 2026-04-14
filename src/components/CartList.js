import React from 'react';
import { useCart } from '../hooks/useCart';
import CartItem from './CartItem';
import EmptyCart from './EmptyCart';

const CartList = () => {
  const { items, loading } = useCart();

  if (loading) {
    // Skeleton Loader
    return (
      <div className="animate-pulse flex flex-col gap-8">
        {[1, 2, 3].map((n) => (
          <div key={n} className="flex gap-4 sm:gap-6 py-6 border-b border-gray-100 last:border-0">
            <div className="w-24 h-24 sm:w-32 sm:h-32 bg-gray-200 rounded-md"></div>
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/4"></div>
              </div>
              <div className="flex justify-between items-end">
                <div className="w-24 h-10 bg-gray-200 rounded"></div>
                <div className="h-5 bg-gray-200 rounded w-16"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!items || items.length === 0) {
    return <EmptyCart />;
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <ul className="px-4 sm:px-6 divide-y divide-gray-100">
        {items.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </ul>
    </div>
  );
};

export default CartList;
