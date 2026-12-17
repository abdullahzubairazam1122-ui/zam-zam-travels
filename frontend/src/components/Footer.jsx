import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-deepNavy text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-heading font-extrabold text-xl tracking-wider">ZAM ZAM <span className="text-gold">TRAVELS</span></h3>
          <p className="text-sm text-gray-300 mt-3 leading-relaxed">
            Delivering dependable domestic and international travel solutions built on trust, transparency, and international service standards.
          </p>
        </div>
        <div>
          <h4 className="font-heading font-bold text-gold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><Link to="/" className="hover:text-gold">Home</Link></li>
            <li><Link to="/about" className="hover:text-gold">About Us</Link></li>
            <li><Link to="/packages" className="hover:text-gold">Tour Packages</Link></li>
            <li><Link to="/gallery" className="hover:text-gold">Gallery</Link></li>
            <li><Link to="/contact" className="hover:text-gold">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-heading font-bold text-gold mb-3">Contact Info</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li className="flex items-center gap-2"><Phone size={14} className="text-gold" /> +92 300 0953911</li>
            <li className="flex items-center gap-2"><Mail size={14} className="text-gold" /> zamzamtravels@gmail.com</li>
            <li className="flex items-center gap-2"><Globe size={14} className="text-gold" /> zamzamtravels.com</li>
            <li className="flex items-center gap-2"><MapPin size={14} className="text-gold" /> Multan, Punjab, Pakistan</li>
          </ul>
        </div>
        <div>
          <h4 className="font-heading font-bold text-gold mb-3">Owners / FYP Team</h4>
          <ul className="space-y-1.5 text-xs text-gray-300">
            <li>Abdullah Zubair (23-CS-175)</li>
            <li>Maroof Afzal (23-CS-127)</li>
            <li>Shahzaib (23-CS-158)</li>
            <li>Rana Muhammad Waqar (23-CS-173)</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} Zam Zam Travels. All Rights Reserved.
      </div>
    </footer>
  );
}
