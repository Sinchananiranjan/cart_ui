import React from 'react';
import { AlertCircle } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import CartList from '../components/CartList';
import CartSummary from '../components/CartSummary';
import CouponBox from '../components/CouponBox';

const CartPage = () => {
  const { error, loading, retry, items } = useCart();

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-2 mb-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">Shopping Cart</h1>
          {!loading && items.length > 0 && (
            <p className="text-gray-500">{items.length} item{items.length > 1 ? 's' : ''} in your cart</p>
          )}
        </div>

        {error && (
          <div className="mb-8 rounded-md bg-red-50 p-4 border border-red-100 flex items-start gap-3 w-full animate-in fade-in slide-in-from-top-2">
            <AlertCircle className="w-5 h-5 text-red-500 mt-0.5" />
            <div className="flex-1">
              <h3 className="text-sm font-medium text-red-800">Error loading cart</h3>
              <p className="mt-1 text-sm text-red-700">{error}</p>
              <button
                onClick={retry}
                className="mt-3 text-sm font-medium text-red-800 hover:text-red-900 underline"
              >
                Try again
              </button>
            </div>
          </div>
        )}

        <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start">
          {/* Main Cart Items Section */}
          <section aria-labelledby="cart-heading" className="lg:col-span-8">
            <h2 id="cart-heading" className="sr-only">Items in your shopping cart</h2>
            <CartList />
          </section>

          {/* Sidebar Summary & Coupon */}
          <section
            aria-labelledby="summary-heading"
            className="mt-16 lg:mt-0 lg:col-span-4"
          >
            <h2 id="summary-heading" className="sr-only">Order summary</h2>
            <div className="sticky top-8">
              <CartSummary />
              {(!loading && items.length > 0) && <CouponBox />}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
