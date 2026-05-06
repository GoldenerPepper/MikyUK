import { useParams, useNavigate } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';

const productDetails: Record<string, any> = {
  '1': {
    id: 1,
    name: 'Hatsune Miku Snow Queen Figure',
    fullName: 'Hatsune Miku Snow Queen Figure, 25 cm, collectible, vinyl collectibles, anime gifts',
    price: 250,
    image: 'https://images.unsplash.com/photo-1767390771795-baf119c2b4e3?w=800',
    description: 'This is anything (100 %) snow figure set. 25 cm all in-height, figure is 18 cm, can collectible vinyl collectibles, anime gifts.',
    longDescription: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
    inStock: true
  },
  '2': {
    id: 2,
    name: 'Hatsune Miku Snow Queen Figure',
    fullName: 'Hatsune Miku Snow Queen Figure, 25 cm, collectible, vinyl collectibles, anime gifts',
    price: 250,
    image: 'https://images.unsplash.com/photo-1767390771795-baf119c2b4e3?w=800',
    description: 'This is anything (100 %) snow figure set. 25 cm all in-height, figure is 18 cm, can collectible vinyl collectibles, anime gifts.',
    longDescription: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    inStock: true
  }
};

export function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = productDetails[id || '1'] || productDetails['1'];

  const handleAddToCart = () => {
    navigate('/cart');
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="max-w-6xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Image Section */}
          <div className="bg-white rounded-lg p-6">
            <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Info Section */}
          <div className="space-y-4">
            <div className="bg-white rounded-lg p-6 space-y-4">
              <h1 className="text-2xl font-semibold text-gray-900">
                {product.fullName}
              </h1>

              <div className="space-y-2">
                <p className="text-sm text-gray-700">{product.description}</p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {product.longDescription}
                </p>
              </div>

              <div className="pt-4">
                <div className="inline-block px-4 py-2 bg-yellow-300 text-gray-900 rounded-lg font-medium">
                  {product.inStock ? 'Available' : 'Out of stock'}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <div className="text-3xl font-bold text-gray-900">
                    {product.price}$
                  </div>
                </div>
                <button
                  onClick={handleAddToCart}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-teal-600 to-teal-400 text-white rounded-lg hover:from-teal-700 hover:to-teal-500 transition-all shadow-md"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>Add to cart</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
