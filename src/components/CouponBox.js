import React, { useState } from 'react';
import { Tag } from 'lucide-react';

const CouponBox = () => {
  const [code, setCode] = useState('');
  const [applied, setApplied] = useState(false);

  const handleApply = (e) => {
    e.preventDefault();
    if (code.trim()) {
      setApplied(true);
      // In a real app we'd dispatch this to Context or an API
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mt-6">
      <h3 className="text-lg font-medium text-gray-900 flex items-center gap-2 mb-4">
        <Tag className="w-5 h-5 text-gray-500" />
        Apply Coupon
      </h3>
      
      {applied ? (
        <div className="p-3 bg-green-50 text-green-700 rounded-md border border-green-200 flex justify-between items-center text-sm">
          <span>Coupon <strong>{code.toUpperCase()}</strong> applied!</span>
          <button 
            onClick={() => { setApplied(false); setCode(''); }}
            className="text-green-800 hover:text-green-900 font-medium"
          >
            Remove
          </button>
        </div>
      ) : (
        <form onSubmit={handleApply} className="flex gap-2">
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Enter promo code"
            className="flex-1 min-w-0 block w-full px-4 py-2 text-gray-900 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
          <button
            type="submit"
            disabled={!code.trim()}
            className="inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-gray-900 hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Apply
          </button>
        </form>
      )}
    </div>
  );
};

export default CouponBox;
