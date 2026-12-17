const dotenv = require('dotenv');
const connectDB = require('./config/db');
const User = require('./models/User');
const Package = require('./models/Package');
const Review = require('./models/Review');

dotenv.config();

const samplePackages = [
  {
    title: 'European Dream Tour',
    destination: 'Paris, France',
    category: 'International',
    price: 799,
    duration: '7 Days / 6 Nights',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80',
    description: 'Explore the Eiffel Tower, Seine River cruise, Louvre Museum, and charming Parisian streets with verified 4-star accommodation and daily breakfast.',
    highlights: ['Eiffel Tower Guided Tour', '4-Star Hotel Stay', 'Daily Breakfast', 'Airport Transfers'],
    availableSlots: 18,
    rating: 4.8,
    reviewsCount: 250,
  },
  {
    title: 'Istanbul Getaway',
    destination: 'Istanbul, Turkey',
    category: 'International',
    price: 599,
    duration: '5 Days / 4 Nights',
    image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=900&q=80',
    description: 'Discover the rich heritage of Istanbul including Hagia Sophia, Blue Mosque, Grand Bazaar, and an unforgettable Bosphorus Sunset Cruise.',
    highlights: ['Bosphorus Cruise', 'Old City Tour', 'Hotel & Breakfast', 'Visa Assistance'],
    availableSlots: 24,
    rating: 4.7,
    reviewsCount: 180,
  },
  {
    title: 'Hunza Adventure Tour',
    destination: 'Hunza, Pakistan',
    category: 'Domestic',
    price: 499,
    duration: '6 Days / 5 Nights',
    image: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=900&q=80',
    description: 'Experience the breathtaking peaks of Rakaposhi, Attabad Lake, Baltit Fort, and Karimabad with comfortable transport and expert local guides.',
    highlights: ['Attabad Lake Boating', 'Baltit & Altit Forts', 'Luxury Transport', 'Breakfast & Dinner'],
    availableSlots: 30,
    rating: 4.9,
    reviewsCount: 320,
  },
  {
    title: 'Umrah Package',
    destination: 'Makkah, Saudi Arabia',
    category: 'Umrah',
    price: 699,
    duration: '14 Days / 13 Nights',
    image: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=900&q=80',
    description: 'Complete peace of mind Umrah journey featuring close-to-Haram hotels, Umrah visa processing, guided Ziyarat tours, and 24/7 support.',
    highlights: ['Umrah Visa Included', 'Near Haram Hotels', 'Makkah & Madinah Ziyarat', '24/7 Support'],
    availableSlots: 40,
    rating: 4.9,
    reviewsCount: 420,
  },
  {
    title: 'Skardu Serenity Escape',
    destination: 'Skardu, Pakistan',
    category: 'Domestic',
    price: 449,
    duration: '5 Days / 4 Nights',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=80',
    description: 'Journey through Shangrila Resort, Upper Kachura Lake, Deosai Plains, and Cold Desert with seamless end-to-end itinerary management.',
    highlights: ['Shangrila Resort', 'Deosai Plains Jeep', 'Guided Sightseeing', 'Hotel Stay'],
    availableSlots: 15,
    rating: 4.8,
    reviewsCount: 145,
  },
  {
    title: 'Dubai Luxury Escape',
    destination: 'Dubai, UAE',
    category: 'Family',
    price: 649,
    duration: '5 Days / 4 Nights',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80',
    description: 'Enjoy Burj Khalifa, Desert Safari with BBQ dinner, Marina Dhow Cruise, and Dubai Mall shopping with effortless family-friendly scheduling.',
    highlights: ['Desert Safari & BBQ', 'Marina Dhow Cruise', 'Burj Khalifa Entry', 'Return Transfers'],
    availableSlots: 20,
    rating: 4.8,
    reviewsCount: 210,
  },
];

const seed = async () => {
  try {
    await connectDB();
    await User.deleteMany();
    await Package.deleteMany();
    await Review.deleteMany();

    await User.create([
      { name: 'Admin Zam Zam', email: 'admin@zamzamtravels.com', phone: '+92 300 0953911', password: 'admin123', role: 'admin' },
      { name: 'Maroof Customer', email: 'customer@zamzamtravels.com', phone: '+92 300 1234567', password: 'customer123', role: 'customer' },
    ]);

    await Package.insertMany(samplePackages);

    await Review.insertMany([
      { name: 'Ahmed Raza', rating: 5, comment: 'Smooth booking process and amazing hospitality throughout our Hunza trip!', packageTitle: 'Hunza Adventure Tour' },
      { name: 'Sana Tariq', rating: 5, comment: 'Best Umrah experience for my family. Hotels were very close to Haram.', packageTitle: 'Umrah Package' },
      { name: 'Bilal Khan', rating: 4, comment: 'Istanbul getaway was super well organized with transparent pricing.', packageTitle: 'Istanbul Getaway' },
    ]);

    console.log('Seed completed! Admin: admin@zamzamtravels.com / admin123');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();
