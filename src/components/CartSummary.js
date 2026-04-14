import React from 'react';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import { useCart } from '../hooks/useCart';

const CartSummary = () => {
  const { items, subtotal, tax, total, loading } = useCart();

  if (loading || items.length === 0) return null;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sm:p-8">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>

      <div className="flow-root">
        <dl className="-my-4 text-sm divide-y divide-gray-100">
          <div className="py-4 flex items-center justify-between">
            <dt className="text-gray-600">Subtotal</dt>
            <dd className="font-medium text-gray-900">${subtotal.toFixed(2)}</dd>
          </div>
          
          <div className="py-4 flex items-center justify-between">
            <dt className="text-gray-600">Tax estimate</dt>
            <dd className="font-medium text-gray-900">${tax.toFixed(2)}</dd>
          </div>
          
          <div className="py-4 flex items-center justify-between">
            <dt className="text-base font-bold text-gray-900">Order total</dt>
            <dd className="text-base font-bold text-gray-900">${total.toFixed(2)}</dd>
          </div>
        </dl>
      </div>

      <div className="mt-8">
        <button
          type="button"
          className="w-full flex justify-center items-center gap-2 bg-indigo-600 border border-transparent rounded-md shadow-sm py-4 px-4 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all transform active:scale-[0.98]"
        >
          Checkout <ArrowRight className="w-5 h-5" />
        </button>
      </div>

      <div className="mt-6 flex justify-center text-center text-sm text-gray-500 flex-col items-center gap-2">
        <div className="flex items-center gap-1 text-green-600 font-medium">
          <ShieldCheck className="w-5 h-5" />
          <span>Secure Checkout</span>
        </div>
        <p>100% money-back guarantee.</p>
      </div>
    </div>
  );
};

export default CartSummary;
