import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, Clock, CheckCircle2, Star } from 'lucide-react';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function PackageDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [pkg, setPkg] = useState(null);
  const [travelDate, setTravelDate] = useState('2027-01-15');
  const [travelers, setTravelers] = useState(1);
  const [passengerName, setPassengerName] = useState(user?.name || '');
  const [passengerPhone, setPassengerPhone] = useState(user?.phone || '');
  const [paymentMethod, setPaymentMethod] = useState('Bank Transfer');
  const [advancePaid, setAdvancePaid] = useState(0);
  const [notes, setNotes] = useState('');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    API.get(`/packages/${id}`).then((res) => {
      setPkg(res.data);
      if (res.data.travelDates?.length) setTravelDate(res.data.travelDates[0]);
    });
  }, [id]);

  if (!pkg) return <p className="text-center py-20 text-gray-500">Loading package details...</p>;

  const totalPrice = pkg.price * travelers;
  const remaining = Math.max(0, totalPrice - (Number(advancePaid) || 0));

  const handleBook = async (e) => {
    e.preventDefault();
    if (!user) return navigate('/login');
    try {
      const res = await API.post('/bookings', {
        packageId: pkg._id,
        travelDate,
        travelers,
        passengerName,
        passengerPhone,
        paymentMethod,
        advancePaid,
        notes,
      });
      setMsg(`Booking Confirmed! Your Booking ID is ${res.data.bookingId}`);
      setTimeout(() => navigate('/dashboard'), 1800);
    } catch (err) {
      setMsg(err.response?.data?.message || 'Booking failed');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 grid lg:grid-cols-3 gap-10">
      <div className="lg:col-span-2">
        <img src={pkg.image} alt={pkg.title} className="w-full h-80 object-cover rounded-2xl shadow" />
        <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-gray-600">
          <span className="flex items-center gap-1 text-navy font-semibold"><MapPin size={16} className="text-gold" /> {pkg.destination}</span>
          <span className="flex items-center gap-1"><Clock size={16} className="text-gold" /> {pkg.duration}</span>
          <span className="flex items-center gap-1"><Star size={16} className="text-gold fill-gold" /> {pkg.rating} ({pkg.reviewsCount} reviews)</span>
        </div>
        <h1 className="font-heading font-extrabold text-3xl text-navy mt-3">{pkg.title}</h1>
        <p className="text-gray-600 mt-4 leading-relaxed">{pkg.description}</p>

        <h3 className="font-heading font-bold text-lg text-navy mt-8 mb-3">Package Highlights</h3>
        <div className="grid sm:grid-cols-2 gap-3">
          {pkg.highlights.map((h) => (
            <div key={h} className="flex items-center gap-2 text-sm bg-ivory px-4 py-3 rounded-xl">
              <CheckCircle2 size={16} className="text-gold" /> {h}
            </div>
          ))}
        </div>
      </div>

      {/* Booking Form */}
      <div className="bg-white border border-ivory rounded-2xl shadow-lg p-6 h-fit sticky top-28">
        <div className="flex justify-between items-center border-b border-ivory pb-4">
          <span className="text-sm text-gray-500">Price per traveler</span>
          <span className="font-heading font-extrabold text-2xl text-navy">${pkg.price}</span>
        </div>

        <form onSubmit={handleBook} className="space-y-4 mt-4 text-sm">
          <div>
            <label className="block font-semibold text-navy mb-1">Select Travel Date</label>
            <select value={travelDate} onChange={(e) => setTravelDate(e.target.value)} className="w-full border rounded-xl px-3 py-2">
              {pkg.travelDates.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          <div>
            <label className="block font-semibold text-navy mb-1">Number of Travelers</label>
            <input type="number" min="1" max="20" value={travelers} onChange={(e) => setTravelers(Number(e.target.value))} className="w-full border rounded-xl px-3 py-2" required />
          </div>
          <div>
            <label className="block font-semibold text-navy mb-1">Passenger Name</label>
            <input type="text" value={passengerName} onChange={(e) => setPassengerName(e.target.value)} className="w-full border rounded-xl px-3 py-2" required />
          </div>
          <div>
            <label className="block font-semibold text-navy mb-1">Phone Number</label>
            <input type="text" value={passengerPhone} onChange={(e) => setPassengerPhone(e.target.value)} className="w-full border rounded-xl px-3 py-2" required />
          </div>
          <div>
            <label className="block font-semibold text-navy mb-1">Payment Method</label>
            <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)} className="w-full border rounded-xl px-3 py-2">
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Cash">Cash Payment</option>
            </select>
          </div>
          <div>
            <label className="block font-semibold text-navy mb-1">Advance Payment ($)</label>
            <input type="number" min="0" max={totalPrice} value={advancePaid} onChange={(e) => setAdvancePaid(e.target.value)} className="w-full border rounded-xl px-3 py-2" />
          </div>
          <div className="bg-ivory p-3 rounded-xl space-y-1">
            <div className="flex justify-between font-bold text-navy"><span>Total Price</span><span>${totalPrice}</span></div>
            <div className="flex justify-between text-xs text-gray-600"><span>Remaining Balance</span><span>${remaining}</span></div>
          </div>

          {msg && <p className="text-xs font-semibold text-green-700 bg-green-50 p-2 rounded-lg">{msg}</p>}

          <button type="submit" className="w-full bg-navy hover:bg-deepNavy text-white font-heading font-bold py-3 rounded-xl transition">
            Confirm Booking
          </button>
        </form>
      </div>
    </div>
  );
}
