import { useNavigate } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { useState } from 'react';

const initialCartItems = [
  {
    id: 1,
    name: 'Anime figure of Hatsune Miku, Handmongmade, Hatsune Miku',
    price: 200,
    image: 'https://images.unsplash.com/photo-1767390771847-b0e047ee30e3?w=200'
  },
  {
    id: 2,
    name: 'Anime singer Miku Hatsune Figure (14.5cm, package)',
    price: 150,
    image: 'https://images.unsplash.com/photo-1767649195411-72e39fdd06dc?w=200'
  }
];

export function CartPage() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState(initialCartItems);

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  const handleRemoveItem = (id: number) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const handleCheckout = () => {
    navigate('/payment');
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-2xl font-semibold text-gray-900 mb-6">Shopping Cart</h1>

        <div className="space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg p-4 flex items-center gap-4"
            >
              <div className="w-24 h-24 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1">
                <h3 className="text-sm text-gray-700 line-clamp-2">
                  {item.name}
                </h3>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-lg font-semibold text-gray-900">
                  {item.price}$
                </div>
                <button
                  onClick={() => handleRemoveItem(item.id)}
                  className="p-2 hover:bg-gray-100 rounded transition-colors"
                >
                  <Trash2 className="w-5 h-5 text-gray-500" />
                </button>
              </div>
            </div>
          ))}

          {cartItems.length === 0 && (
            <div className="bg-white rounded-lg p-12 text-center">
              <p className="text-gray-500">Your cart is empty</p>
            </div>
          )}

          {cartItems.length > 0 && (
            <div className="bg-white rounded-lg p-6 space-y-4">
              <div className="flex items-center justify-between text-xl font-semibold">
                <span>Total:</span>
                <span>{total}$</span>
              </div>
              <button
                onClick={handleCheckout}
                className="w-full py-3 bg-gradient-to-r from-teal-600 to-teal-400 text-white rounded-lg hover:from-teal-700 hover:to-teal-500 transition-all shadow-md"
              >
                Proceed to Checkout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
