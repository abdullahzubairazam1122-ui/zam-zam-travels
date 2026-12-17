const team = [
  { name: 'Abdullah Zubair', roll: '23-CS-175', phone: '03126738907', role: 'Co-Founder & Developer' },
  { name: 'Maroof Afzal', roll: '23-CS-127', phone: '+92 300 0953911', role: 'Co-Founder & Brand Lead' },
  { name: 'Shahzaib', roll: '23-CS-158', phone: '03231164133', role: 'Co-Founder & Backend Lead' },
  { name: 'Rana Muhammad Waqar', roll: '23-CS-173', phone: '+92 302 0875016', role: 'Co-Founder & Operations' },
];

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-14">
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-gold font-heading font-semibold text-xs tracking-[0.2em] uppercase">Brand Overview</span>
        <h1 className="font-heading font-extrabold text-4xl text-navy mt-2">About Zam Zam Travels</h1>
        <p className="text-gray-600 mt-4 leading-relaxed">
          Zam Zam Travels is an established travel agency and online booking platform dedicated to delivering dependable domestic and international travel management. Built on trust, transparency, and international service standards, we bridge personalized hospitality with modern digital reservation technology.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mt-12">
        <div className="bg-ivory p-8 rounded-2xl border border-gold/30">
          <h2 className="font-heading font-bold text-2xl text-navy">Our Mission</h2>
          <p className="text-sm text-gray-600 mt-3 leading-relaxed">
            To simplify global and domestic travel by combining intuitive online booking systems with attentive, customer-first travel management, transparent pricing, and dependable support at every stage of the journey.
          </p>
        </div>
        <div className="bg-navy text-white p-8 rounded-2xl">
          <h2 className="font-heading font-bold text-2xl text-gold">Our Vision</h2>
          <p className="text-sm text-gray-200 mt-3 leading-relaxed">
            To become a premier, internationally recognized travel brand known for setting the benchmark in digital travel convenience, service reliability, and refined customer experiences across domestic and global destinations.
          </p>
        </div>
      </div>

      <div className="mt-16">
        <h2 className="font-heading font-extrabold text-3xl text-navy text-center mb-8">Owners & Development Team</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((m) => (
            <div key={m.roll} className="bg-white border border-ivory rounded-2xl p-6 text-center shadow-sm">
              <div className="w-16 h-16 mx-auto rounded-full bg-navy text-gold font-heading font-extrabold text-xl flex items-center justify-center">
                {m.name.charAt(0)}
              </div>
              <h3 className="font-heading font-bold text-navy mt-4">{m.name}</h3>
              <p className="text-xs text-gold font-semibold mt-1">{m.role}</p>
              <p className="text-xs text-gray-500 mt-2">Roll No: {m.roll}</p>
              <p className="text-xs text-gray-500">{m.phone}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
