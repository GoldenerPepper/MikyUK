export function ProfilePage() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="max-w-5xl mx-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-4">
          {/* Left Column - Profile */}
          <div className="space-y-3">
            {/* Avatar */}
            <div className="aspect-square w-full rounded-lg overflow-hidden bg-white">
              <img
                src="https://images.unsplash.com/photo-1559607552-67f0b9c56d3e?w=400"
                alt="Profile Avatar"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Create Portrait Button */}
            <button className="w-full py-2.5 px-4 bg-white border border-gray-800 rounded-lg text-sm text-gray-900 hover:bg-gray-50 transition-colors">
              Create your portrait
            </button>
          </div>

          {/* Right Column - Info Fields */}
          <div className="space-y-3">
            {/* Your Name */}
            <input
              type="text"
              placeholder="Your Name"
              className="w-full py-2.5 px-4 bg-white border border-gray-300 rounded-lg text-center text-sm text-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-400"
            />

            {/* Date and Gender Row */}
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="DD/MM/YYYY"
                className="py-2.5 px-4 bg-white border border-gray-300 rounded-lg text-center text-sm text-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-400"
              />
              <select className="py-2.5 px-4 bg-white border border-gray-300 rounded-lg text-center text-sm text-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-400">
                <option>F/M/O</option>
                <option>F</option>
                <option>M</option>
                <option>O</option>
              </select>
            </div>

            {/* Place Of Delivery */}
            <input
              type="text"
              placeholder="Place Of Delivery"
              className="w-full py-2.5 px-4 bg-white border border-gray-300 rounded-lg text-center text-sm text-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-400"
            />

            {/* Order Number */}
            <div className="w-full py-2.5 px-4 bg-white border border-gray-300 rounded-lg text-center text-sm">
              <span className="text-gray-500">You Order Number: </span>
              <span className="text-gray-900">234</span>
            </div>

            {/* Delivery Date */}
            <div className="w-full py-2.5 px-4 bg-white border border-gray-300 rounded-lg text-center text-sm">
              <span className="text-gray-500">The nearest delivery date: </span>
              <span className="text-gray-900">March 15</span>
            </div>

            {/* Your Orders Button */}
            <button className="w-full py-3 px-4 bg-gradient-to-r from-teal-600 to-teal-400 rounded-lg text-sm text-white hover:from-teal-700 hover:to-teal-500 transition-all">
              Your orders
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
