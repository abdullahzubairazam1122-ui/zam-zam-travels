import { Link, useNavigate } from 'react-router-dom';
import { Phone, Mail, Plane, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="w-full sticky top-0 z-40 shadow-sm">
      {/* Top Bar */}
      <div className="bg-deepNavy text-white text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><Phone size={12} className="text-gold" /> +92 300 0953911</span>
            <span className="flex items-center gap-1"><Mail size={12} className="text-gold" /> zamzamtravels@gmail.com</span>
          </div>
          <span className="text-gold font-medium tracking-wide">Journeys of Trust — Multan, Pakistan</span>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="bg-white border-b border-ivory px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-navy flex items-center justify-center">
              <span className="font-heading font-extrabold text-xl text-white">Z</span>
              <Plane size={12} className="text-gold -ml-1 -mt-3" />
            </div>
            <div className="leading-tight">
              <span className="block font-heading font-extrabold text-lg text-navy tracking-wider">ZAM ZAM</span>
              <span className="block text-[10px] font-semibold tracking-[0.28em] text-gold">TRAVELS</span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-6 text-sm font-heading font-medium text-navy">
            <Link to="/" className="hover:text-gold transition">Home</Link>
            <Link to="/about" className="hover:text-gold transition">About Us</Link>
            <Link to="/packages" className="hover:text-gold transition">Tour Packages</Link>
            <Link to="/gallery" className="hover:text-gold transition">Gallery</Link>
            <Link to="/contact" className="hover:text-gold transition">Contact Us</Link>
          </div>

          <div className="flex items-center gap-3">
            {user ? (
              <>
                <Link
                  to={user.role === 'admin' ? '/admin' : '/dashboard'}
                  className="flex items-center gap-1.5 text-xs font-heading font-semibold px-3 py-2 rounded-lg border border-navy text-navy hover:bg-ivory transition"
                >
                  <LayoutDashboard size={14} /> {user.role === 'admin' ? 'Admin' : 'Dashboard'}
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1 text-xs font-heading font-semibold px-3 py-2 rounded-lg bg-navy text-white hover:bg-deepNavy transition"
                >
                  <LogOut size={14} /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-sm font-heading font-semibold px-4 py-2 rounded-lg border border-navy text-navy hover:bg-ivory transition">
                  Login
                </Link>
                <Link to="/packages" className="text-sm font-heading font-semibold px-4 py-2 rounded-lg bg-navy text-white hover:bg-deepNavy transition">
                  Book Now
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
