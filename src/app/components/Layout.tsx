import { Link, useNavigate } from 'react-router-dom';
import { Search, Flag, ShoppingCart, User } from 'lucide-react';

export function Layout({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-200">
      <div className="bg-white">
        {/* Header */}
        <header
          className="relative h-32 bg-gradient-to-r from-pink-300 via-cyan-300 to-cyan-400 px-6 py-3 flex items-center justify-between"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1571527831441-e94409cac577?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-pink-400/70 via-cyan-400/60 to-cyan-500/70" />

          {/* Logo */}
          <Link to="/" className="relative z-10">
            <h1 className="text-white text-xl tracking-wide">MIKUUK.COM</h1>
          </Link>

          {/* Search */}
          <div className="relative z-10 flex-1 max-w-sm mx-8">
            <div className="relative">
              <input
                type="text"
                placeholder="search"
                className="w-full px-4 py-1.5 pl-9 rounded-md bg-white text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
              />
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            </div>
          </div>

          {/* Navigation Icons */}
          <div className="relative z-10 flex items-center gap-2">
            <button className="p-1.5 hover:bg-white/20 rounded transition-colors">
              <Flag className="w-5 h-5 text-white" />
            </button>
            <button
              onClick={() => navigate('/cart')}
              className="p-1.5 hover:bg-white/20 rounded transition-colors"
            >
              <ShoppingCart className="w-5 h-5 text-white" />
            </button>
            <button
              onClick={() => navigate('/profile')}
              className="p-1.5 hover:bg-white/20 rounded transition-colors"
            >
              <User className="w-5 h-5 text-white" />
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main>{children}</main>
      </div>
    </div>
  );
}
