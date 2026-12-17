import { useEffect, useState } from 'react';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);

  const loadBookings = () => API.get('/bookings/my').then((res) => setBookings(res.data));

  useEffect(() => {
    loadBookings();
  }, []);

  const cancelBooking = async (id) => {
    await API.put(`/bookings/${id}/cancel`);
    loadBookings();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="bg-navy text-white rounded-2xl p-6 mb-8 flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="font-heading font-extrabold text-2xl">Welcome, {user?.name}</h1>
          <p className="text-xs text-gold mt-1">{user?.email} • Customer Dashboard</p>
        </div>
        <button onClick={() => window.print()} className="bg-gold text-deepNavy font-heading font-bold text-xs px-4 py-2 rounded-lg">
          Print Receipt
        </button>
      </div>

      <h2 className="font-heading font-bold text-xl text-navy mb-4">My Bookings</h2>
      <div className="space-y-4">
        {bookings.map((b) => (
          <div key={b._id} className="bg-white border border-ivory shadow-sm rounded-2xl p-5 flex flex-wrap justify-between items-center gap-4">
            <div>
              <span className="text-xs font-bold text-gold">{b.bookingId}</span>
              <h3 className="font-heading font-bold text-navy">{b.package?.title}</h3>
              <p className="text-xs text-gray-500">Travel Date: {b.travelDate} • Travelers: {b.travelers} • Method: {b.paymentMethod}</p>
            </div>
            <div className="text-right space-y-1">
              <p className="font-heading font-bold text-navy">Total: ${b.totalPrice}</p>
              <p className="text-xs text-gray-500">Paid: ${b.advancePaid} | Remaining: ${b.remainingBalance}</p>
              <div className="flex items-center justify-end gap-2 mt-2">
                <span className="text-xs px-2.5 py-1 rounded-full bg-ivory text-navy font-semibold">{b.status}</span>
                {b.status === 'Pending' && (
                  <button onClick={() => cancelBooking(b._id)} className="text-xs text-red-600 font-semibold hover:underline">Cancel</button>
                )}
              </div>
            </div>
          </div>
        ))}
        {bookings.length === 0 && <p className="text-gray-500 text-sm">You have not made any bookings yet.</p>}
      </div>
    </div>
  );
}
