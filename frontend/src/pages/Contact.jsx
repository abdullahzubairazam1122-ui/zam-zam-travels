import { useState } from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import API from '../api/axios';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/contact', form);
      setStatus(res.data.message);
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch {
      setStatus('Failed to send message. Please try again.');
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-14 grid md:grid-cols-2 gap-10">
      <div>
        <span className="text-gold font-heading font-semibold text-xs tracking-[0.2em] uppercase">Get In Touch</span>
        <h1 className="font-heading font-extrabold text-3xl text-navy mt-2">Contact Zam Zam Travels</h1>
        <p className="text-sm text-gray-600 mt-3">Have a question about packages, Umrah booking, or custom itineraries? Reach out anytime.</p>
        <div className="space-y-4 mt-8 text-sm">
          <p className="flex items-center gap-3"><Phone className="text-gold" size={18} /> +92 300 0953911</p>
          <p className="flex items-center gap-3"><Mail className="text-gold" size={18} /> zamzamtravels@gmail.com</p>
          <p className="flex items-center gap-3"><MapPin className="text-gold" size={18} /> Multan, Punjab, Pakistan</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-ivory p-8 rounded-2xl space-y-4 shadow-sm">
        <input type="text" placeholder="Your Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-white text-sm outline-none" required />
        <input type="email" placeholder="Your Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-white text-sm outline-none" required />
        <input type="text" placeholder="Phone Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-white text-sm outline-none" />
        <textarea rows="4" placeholder="Your Message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-white text-sm outline-none" required />
        {status && <p className="text-xs font-semibold text-navy">{status}</p>}
        <button className="w-full bg-navy hover:bg-deepNavy text-white font-heading font-bold py-3 rounded-xl transition">Send Message</button>
      </form>
    </div>
  );
}
