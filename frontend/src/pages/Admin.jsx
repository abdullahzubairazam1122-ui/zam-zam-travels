import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import API from '../api/axios';

export default function Admin() {
  const [stats, setStats] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [packages, setPackages] = useState([]);
  const [newPkg, setNewPkg] = useState({
    title: '', destination: '', category: 'International', price: 500, duration: '5 Days / 4 Nights',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
    description: 'Curated luxury tour package by Zam Zam Travels.',
  });

  const loadAll = async () => {
    const [s, b, p] = await Promise.all([
      API.get('/admin/stats'),
      API.get('/bookings'),
      API.get('/packages'),
    ]);
    setStats(s.data);
    setBookings(b.data);
    setPackages(p.data);
  };

  useEffect(() => {
    loadAll();
  }, []);

  const updateBooking = async (id, status, paymentStatus) => {
    await API.put(`/bookings/${id}/status`, { status, paymentStatus });
    loadAll();
  };

  const addPackage = async (e) => {
    e.preventDefault();
    await API.post('/packages', newPkg);
    setNewPkg({ ...newPkg, title: '', destination: '' });
    loadAll();
  };

  const deletePackage = async (id) => {
    await API.delete(`/packages/${id}`);
    loadAll();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-10">
      <div className="flex justify-between items-center">
        <h1 className="font-heading font-extrabold text-3xl text-navy">Admin Dashboard</h1>
        <button onClick={() => window.print()} className="bg-navy text-white text-xs font-heading font-semibold px-4 py-2 rounded-lg">
          Export / Print Report
        </button>
      </div>

      {/* KPI Cards */}
      {stats && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-navy text-white p-5 rounded-2xl"><p className="text-xs text-gold">Total Customers</p><p className="text-3xl font-heading font-extrabold mt-1">{stats.totalCustomers}</p></div>
          <div className="bg-ivory p-5 rounded-2xl"><p className="text-xs text-gray-500">Total Packages</p><p className="text-3xl font-heading font-extrabold text-navy mt-1">{stats.totalPackages}</p></div>
          <div className="bg-ivory p-5 rounded-2xl"><p className="text-xs text-gray-500">Total Bookings</p><p className="text-3xl font-heading font-extrabold text-navy mt-1">{stats.totalBookings}</p></div>
          <div className="bg-gold text-deepNavy p-5 rounded-2xl"><p className="text-xs font-semibold">Total Revenue</p><p className="text-3xl font-heading font-extrabold mt-1">${stats.totalRevenue}</p></div>
        </div>
      )}

      {/* Revenue Chart */}
      {stats && (
        <div className="bg-white border border-ivory rounded-2xl p-6 shadow-sm">
          <h2 className="font-heading font-bold text-lg text-navy mb-4">Monthly Revenue Overview</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.monthlyRevenue}>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="revenue" fill="#142b45" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Manage Bookings */}
      <div className="bg-white border border-ivory rounded-2xl p-6 shadow-sm overflow-x-auto">
        <h2 className="font-heading font-bold text-lg text-navy mb-4">Manage Bookings</h2>
        <table className="w-full text-sm text-left">
          <thead className="bg-ivory text-navy font-heading text-xs">
            <tr><th className="p-3">ID</th><th className="p-3">Customer</th><th className="p-3">Package</th><th className="p-3">Total</th><th className="p-3">Status</th><th className="p-3">Actions</th></tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b._id} className="border-b border-ivory">
                <td className="p-3 font-semibold text-gold">{b.bookingId}</td>
                <td className="p-3">{b.passengerName}</td>
                <td className="p-3">{b.package?.title}</td>
                <td className="p-3 font-bold">${b.totalPrice}</td>
                <td className="p-3">{b.status} / {b.paymentStatus}</td>
                <td className="p-3 space-x-2">
                  <button onClick={() => updateBooking(b._id, 'Approved', 'Verified')} className="text-xs bg-green-600 text-white px-2.5 py-1 rounded">Approve</button>
                  <button onClick={() => updateBooking(b._id, 'Rejected', 'Pending')} className="text-xs bg-red-600 text-white px-2.5 py-1 rounded">Reject</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Package */}
      <div className="bg-ivory rounded-2xl p-6">
        <h2 className="font-heading font-bold text-lg text-navy mb-4">Add New Tour Package</h2>
        <form onSubmit={addPackage} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
          <input placeholder="Title" value={newPkg.title} onChange={(e) => setNewPkg({ ...newPkg, title: e.target.value })} className="p-2.5 rounded-xl bg-white" required />
          <input placeholder="Destination" value={newPkg.destination} onChange={(e) => setNewPkg({ ...newPkg, destination: e.target.value })} className="p-2.5 rounded-xl bg-white" required />
          <input type="number" placeholder="Price ($)" value={newPkg.price} onChange={(e) => setNewPkg({ ...newPkg, price: Number(e.target.value) })} className="p-2.5 rounded-xl bg-white" required />
          <input placeholder="Duration" value={newPkg.duration} onChange={(e) => setNewPkg({ ...newPkg, duration: e.target.value })} className="p-2.5 rounded-xl bg-white" required />
          <select value={newPkg.category} onChange={(e) => setNewPkg({ ...newPkg, category: e.target.value })} className="p-2.5 rounded-xl bg-white">
            <option>Domestic</option><option>International</option><option>Umrah</option><option>Family</option><option>Honeymoon</option>
          </select>
          <button className="bg-navy text-white font-heading font-bold rounded-xl px-4 py-2.5">Add Package</button>
        </form>
        <div className="mt-6 flex flex-wrap gap-2">
          {packages.map((p) => (
            <span key={p._id} className="bg-white px-3 py-1.5 rounded-full text-xs flex items-center gap-2 border">
              {p.title} (${p.price})
              <button onClick={() => deletePackage(p._id)} className="text-red-500 font-bold">×</button>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
