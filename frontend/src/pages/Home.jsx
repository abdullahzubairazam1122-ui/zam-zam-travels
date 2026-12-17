import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, ShieldCheck, Globe, Headphones, ArrowRight, Star } from 'lucide-react';
import API from '../api/axios';
import PackageCard from '../components/PackageCard';

export default function Home() {
  const [packages, setPackages] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    API.get('/packages').then((res) => setPackages(res.data.slice(0, 4))).catch(() => {});
    API.get('/reviews').then((res) => setReviews(res.data.slice(0, 3))).catch(() => {});
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/packages?search=${encodeURIComponent(search)}`);
  };

  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative bg-deepNavy text-white py-20 px-4"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(13,29,48,0.88), rgba(20,43,69,0.55)), url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="max-w-7xl mx-auto">
          <p className="font-heading text-gold text-sm tracking-[0.2em] uppercase font-semibold">Explore The World With</p>
          <h1 className="font-heading font-extrabold text-4xl md:text-6xl mt-2 leading-tight">
            Zam Zam Travels
          </h1>
          <p className="text-gray-200 mt-3 max-w-xl text-base">
            Your Trusted Travel Partner for Unforgettable Domestic & International Journeys.
          </p>

          <div className="flex flex-wrap gap-6 mt-6 text-sm">
            <span className="flex items-center gap-2"><Globe className="text-gold" size={18} /> Worldwide Destinations</span>
            <span className="flex items-center gap-2"><ShieldCheck className="text-gold" size={18} /> Safe & Secure Travel</span>
            <span className="flex items-center gap-2"><Headphones className="text-gold" size={18} /> 24/7 Customer Support</span>
          </div>

          {/* Search Bar */}
          <form
            onSubmit={handleSearch}
            className="mt-10 bg-white rounded-2xl p-3 max-w-3xl shadow-2xl flex flex-col sm:flex-row gap-3 items-stretch sm:items-center"
          >
            <input
              type="text"
              placeholder="Search destination (e.g. Hunza, Istanbul, Umrah)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 px-4 py-3 text-navy outline-none text-sm rounded-xl bg-ivory/60"
            />
            <button
              type="submit"
              className="bg-navy hover:bg-deepNavy text-white font-heading font-semibold text-sm px-6 py-3 rounded-xl flex items-center justify-center gap-2 transition"
            >
              <Search size={16} /> Search Packages
            </button>
          </form>
        </div>
      </section>

      {/* Popular Packages */}
      <section className="max-w-7xl mx-auto px-4 mt-16">
        <div className="flex flex-wrap justify-between items-end mb-8 gap-4">
          <div>
            <span className="text-gold font-heading font-semibold text-xs tracking-[0.2em] uppercase">— Our Popular —</span>
            <h2 className="font-heading font-extrabold text-3xl text-navy mt-1">Tour Packages</h2>
            <p className="text-gray-500 text-sm mt-1">Discover breathtaking destinations with our exclusive travel packages.</p>
          </div>
          <Link
            to="/packages"
            className="inline-flex items-center gap-2 text-sm font-heading font-semibold text-navy border border-navy px-5 py-2.5 rounded-full hover:bg-navy hover:text-white transition"
          >
            View All Packages <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg) => (
            <PackageCard key={pkg._id} pkg={pkg} />
          ))}
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="bg-ivory py-14 px-4 mt-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-gold font-heading font-semibold text-xs tracking-[0.2em] uppercase">Testimonials</span>
            <h2 className="font-heading font-extrabold text-3xl text-navy mt-1">What Our Travelers Say</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((r) => (
              <div key={r._id} className="bg-white p-6 rounded-2xl shadow-sm border border-gold/20">
                <div className="flex gap-1 mb-3">
                  {[...Array(r.rating)].map((_, i) => (
                    <Star key={i} size={15} className="text-gold fill-gold" />
                  ))}
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">"{r.comment}"</p>
                <div className="mt-4 pt-3 border-t border-ivory">
                  <p className="font-heading font-bold text-navy text-sm">{r.name}</p>
                  <p className="text-xs text-gold">{r.packageTitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
