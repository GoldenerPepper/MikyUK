import { useState } from 'react';

export function PaymentPage() {
  const [cardNumber, setCardNumber] = useState('');
  const [date, setDate] = useState('');
  const [ccv, setCcv] = useState('');
  const [cardName, setCardName] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');

  const handlePayment = () => {
    alert('Payment processed successfully!');
  };

  return (
    <div className="min-h-screen bg-gray-400 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-8 space-y-6">
        {/* Card Number */}
        <div>
          <input
            type="text"
            placeholder="Card Number"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
            className="w-full px-6 py-4 bg-teal-300 text-gray-900 placeholder-gray-700 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>

        {/* Date and CCV */}
        <div className="grid grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="px-6 py-4 bg-teal-300 text-gray-900 placeholder-gray-700 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
          <input
            type="text"
            placeholder="CCV"
            value={ccv}
            onChange={(e) => setCcv(e.target.value)}
            className="px-6 py-4 bg-teal-300 text-gray-900 placeholder-gray-700 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>

        {/* Name on the card */}
        <div>
          <input
            type="text"
            placeholder="Name on the card"
            value={cardName}
            onChange={(e) => setCardName(e.target.value)}
            className="w-full px-6 py-4 bg-teal-300 text-gray-900 placeholder-gray-700 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>

        {/* Delivery Address */}
        <div>
          <textarea
            placeholder="Delivery Address:"
            value={deliveryAddress}
            onChange={(e) => setDeliveryAddress(e.target.value)}
            rows={6}
            className="w-full px-6 py-4 bg-gray-200 text-gray-900 placeholder-gray-600 rounded-xl text-lg resize-none focus:outline-none focus:ring-2 focus:ring-gray-400"
          />
        </div>

        {/* Payment Button */}
        <div>
          <button
            onClick={handlePayment}
            className="w-full px-6 py-4 bg-teal-300 text-gray-900 rounded-xl text-xl font-semibold hover:bg-teal-400 transition-colors"
          >
            Payment: 200$
          </button>
        </div>
      </div>
    </div>
  );
}
