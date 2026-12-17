const photos = [
  'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
];

export default function Gallery() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <span className="text-gold font-heading font-semibold text-xs tracking-[0.2em] uppercase">Visuals</span>
        <h1 className="font-heading font-extrabold text-3xl text-navy mt-1">Travel Gallery</h1>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {photos.map((url, idx) => (
          <img key={idx} src={url} alt={`Destination ${idx + 1}`} className="w-full h-64 object-cover rounded-2xl shadow hover:scale-[1.02] transition" />
        ))}
      </div>
    </div>
  );
}
