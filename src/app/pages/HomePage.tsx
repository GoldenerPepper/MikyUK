import { useNavigate } from 'react-router-dom';

const products = [
  {
    id: 1,
    name: 'Anime figure of Hatsune Miku, Handmongmade, Hatsune Miku',
    price: 200,
    image: 'https://images.unsplash.com/photo-1767390771847-b0e047ee30e3?w=400'
  },
  {
    id: 2,
    name: 'Hatsune Miku Snow Queen Figure, 25 cm, collectible, vinyl collectibles, anime gifts',
    price: 250,
    image: 'https://images.unsplash.com/photo-1767390771795-baf119c2b4e3?w=400'
  },
  {
    id: 3,
    name: 'Anime figure of Hatsune Miku, Handmongmade, Hatsune Miku',
    price: 200,
    image: 'https://images.unsplash.com/photo-1767390771751-74513d2e00e9?w=400'
  },
  {
    id: 4,
    name: 'Anime singer Miku Hatsune Figure (14.5cm, package)',
    price: 150,
    image: 'https://images.unsplash.com/photo-1767649195411-72e39fdd06dc?w=400'
  },
  {
    id: 5,
    name: 'Hatsune Miku Collectible Figure 18cm',
    price: 180,
    image: 'https://images.unsplash.com/photo-1767700629009-c5b5dc7b5947?w=400'
  },
  {
    id: 6,
    name: 'Hatsune Miku Limited Edition Figure',
    price: 300,
    image: 'https://images.unsplash.com/photo-1626253038923-a81ea7f0f0f9?w=400'
  }
];

export function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              onClick={() => navigate(`/product/${product.id}`)}
              className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition-shadow cursor-pointer"
            >
              <div className="aspect-square bg-gray-200">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 space-y-2">
                <h3 className="text-sm text-gray-700 line-clamp-2 min-h-[2.5rem]">
                  {product.name}
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold text-gray-900">
                    {product.price}$
                  </span>
                  <button className="px-4 py-1.5 bg-gradient-to-r from-teal-600 to-teal-400 text-white text-sm rounded hover:from-teal-700 hover:to-teal-500 transition-all">
                    Buy
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
