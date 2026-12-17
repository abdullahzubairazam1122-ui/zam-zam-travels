import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import API from '../api/axios';
import PackageCard from '../components/PackageCard';

const categories = ['All', 'Domestic', 'International', 'Umrah', 'Family', 'Honeymoon'];

export default function Packages() {
  const [searchParams] = useSearchParams();
  const [packages, setPackages] = useState([]);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState(1500);

  const fetchPackages = async () => {
    const res = await API.get('/packages', { params: { search, category, maxPrice } });
    setPackages(res.data);
  };

  useEffect(() => {
    fetchPackages();
  }, [category, maxPrice]);

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchPackages();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="font-heading font-extrabold text-3xl text-navy">Tour Packages</h1>
      <p className="text-sm text-gray-500 mt-1">Filter by destination, category, or budget.</p>

      <div className="bg-ivory p-4 rounded-2xl mt-6 flex flex-wrap gap-4 items-center justify-between">
        <form onSubmit={handleSubmit} className="flex gap-2 flex-1 min-w-[240px]">
          <input
            type="text"
            placeholder="Search destination..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 px-4 py-2 rounded-xl border border-gray-200 text-sm outline-none"
          />
          <button className="bg-navy text-white px-4 py-2 rounded-xl text-sm font-heading font-semibold">Search</button>
        </form>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-heading font-semibold transition ${
                category === cat ? 'bg-navy text-white' : 'bg-white text-navy border border-navy/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-navy">
          <span>Max: ${maxPrice}</span>
          <input
            type="range"
            min="200"
            max="2000"
            step="50"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {packages.map((pkg) => (
          <PackageCard key={pkg._id} pkg={pkg} />
        ))}
      </div>
      {packages.length === 0 && (
        <p className="text-center text-gray-500 py-16">No tour packages match your filters.</p>
      )}
    </div>
  );
}
