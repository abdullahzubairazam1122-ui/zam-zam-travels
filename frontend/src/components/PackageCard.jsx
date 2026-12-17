import { Link } from 'react-router-dom';
import { MapPin, Star, ArrowRight } from 'lucide-react';

export default function PackageCard({ pkg }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md border border-ivory hover:shadow-xl transition group">
      <div className="relative h-48 overflow-hidden">
        <img
          src={pkg.image}
          alt={pkg.title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
        <span className="absolute top-3 right-3 bg-gold text-deepNavy font-heading font-bold text-xs px-3 py-1 rounded-full shadow">
          From ${pkg.price}
        </span>
        <span className="absolute bottom-3 left-3 bg-deepNavy/80 text-white text-xs px-2.5 py-1 rounded-full flex items-center gap-1">
          <MapPin size={12} className="text-gold" /> {pkg.destination}
        </span>
      </div>
      <div className="p-4 flex items-center justify-between">
        <div>
          <h3 className="font-heading font-bold text-navy text-base">{pkg.title}</h3>
          <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
            <Star size={13} className="text-gold fill-gold" />
            <span className="font-semibold text-navy">{pkg.rating}</span>
            <span>({pkg.reviewsCount} Reviews)</span>
          </div>
        </div>
        <Link
          to={`/packages/${pkg._id}`}
          className="w-9 h-9 rounded-full bg-navy text-white flex items-center justify-center hover:bg-gold hover:text-deepNavy transition"
        >
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
