// Photos live in /public/images (see CREDITS.md there for photo licences).
export const CITIES = [
  { name: 'Chandigarh', tone: '#f97316', img: '/images/chandigarh.png', hub: 'Sector 17 Plaza Hub' },
  { name: 'Mohali', tone: '#0ea5e9', img: '/images/mohali.jpg', hub: 'Phase 3B2 Market Hub' },
  { name: 'Delhi', tone: '#e11d48', img: '/images/delhi.png', hub: 'Connaught Place Hub' },
  { name: 'Manali', tone: '#10b981', img: '/images/manali.png', hub: 'Mall Road Basecamp' },
  { name: 'Goa', tone: '#f59e0b', img: '/images/goa.png', hub: 'Calangute Coastal Hub' },
];
export const CATEGORIES = ['Scooter', 'Adventure', 'Cruiser', 'Sports'];
export const DEPOSIT = 500;
export const BIKES = [
  { id: 'vespa-gts', name: 'Vespa GTS 300', category: 'Scooter', price: 1999, cc: 278, mileage: 30, fuel: 'Petrol', img: 'vespa-gts-300.jpg', cities: ['Chandigarh', 'Mohali', 'Delhi', 'Goa'], tagline: 'Iconic Italian styling with punchy 278cc performance for effortless city cruising.' },
  { id: 'panigale-959', name: 'Ducati 959 Panigale', category: 'Sports', price: 6999, cc: 955, mileage: 16, fuel: 'Petrol', img: 'ducati-panigale.jpg', cities: ['Delhi', 'Goa'], tagline: 'Precision Italian superbike engineered for exhilarating highway and coastal runs.' },
  { id: 'fat-boy', name: 'Harley-Davidson Fat Boy', category: 'Cruiser', price: 7499, cc: 1584, mileage: 18, fuel: 'Petrol', img: 'harley-fat-boy.jpg', cities: ['Chandigarh', 'Delhi', 'Goa'], tagline: 'Muscular stance and deep V-Twin torque built for long open roads.' },
  { id: 'r1250gs', name: 'BMW R 1250 GS', category: 'Adventure', price: 7999, cc: 1254, mileage: 20, fuel: 'Petrol', img: 'bmw-r1250gs.jpg', cities: ['Chandigarh', 'Delhi', 'Manali'], tagline: 'The benchmark adventure tourer, ready for Himalayan passes and tarmac alike.' },
  { id: 'yamaha-tmax', name: 'Yamaha TMAX 560', category: 'Scooter', price: 2499, cc: 562, mileage: 22, fuel: 'Petrol', img: 'yamaha-tmax.jpg', cities: ['Chandigarh', 'Mohali', 'Goa'], tagline: 'Maxi-scooter comfort meets twin-cylinder highway capability.' },
  { id: 'zx10r', name: 'Kawasaki Ninja ZX-10R', category: 'Sports', price: 7499, cc: 998, mileage: 15, fuel: 'Petrol', img: 'kawasaki-zx10r.jpg', cities: ['Mohali', 'Delhi', 'Goa'], tagline: 'WorldSBK-bred inline-four superbike with razor-sharp aerodynamics.' },
  { id: 'triumph-bobber', name: 'Triumph Bonneville Bobber', category: 'Cruiser', price: 5499, cc: 1200, mileage: 21, fuel: 'Petrol', img: 'triumph-bobber.jpg', cities: ['Chandigarh', 'Mohali', 'Manali'], tagline: 'Stripped-back British custom with effortless low-end twin torque.' },
  { id: 'ktm-1290-sar', name: 'KTM 1290 Super Adventure', category: 'Adventure', price: 6499, cc: 1301, mileage: 17, fuel: 'Petrol', img: 'ktm-1290-adventure.jpg', cities: ['Chandigarh', 'Delhi', 'Manali'], tagline: '160 HP V-Twin adventure beast built to conquer rugged mountain trails.' },
];
export const REVIEWS = [
  { name: 'Arjun Rawat', city: 'Delhi', bike: 'BMW R 1250 GS', text: 'Took the BMW R 1250 GS on my Manali trip. The bike was spotless and pickup was seamless. Highly recommend BikeGlide!' },
  { name: 'Priya Sharma', city: 'Chandigarh', bike: 'Vespa GTS 300', text: 'Used the Vespa GTS around Chandigarh for a week. Stylish, comfortable, easy booking, and great customer service.' },
  { name: 'Karan Mehta', city: 'Goa', bike: 'Harley Fat Boy', text: 'Cruising Goa on a Harley Fat Boy was unforgettable. The 24/7 support gave me confidence throughout my ride.' },
];
export const FAQ = [
  ['What documents do I need?', 'A valid driving licence and a government photo ID. Both are checked at pickup.'],
  ['Can I cancel my booking?', 'Yes. Upcoming bookings can be cancelled for free from the My Bookings page.'],
  ['Is fuel included?', 'No. Bikes are handed over with fuel and should be returned at the same level.'],
  ['How does the ₹500 security deposit work?', 'A flat ₹500 refundable deposit is added at booking and returned when you drop off the bike.'],
];
export const bikesIn = (city) => BIKES.filter((b) => b.cities.includes(city)).length;
export const todayISO = () => new Date().toISOString().slice(0, 10);
export const addDays = (iso, n) => { const d = new Date(iso); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
export const daysBetween = (a, b) => Math.max(1, Math.round((new Date(b) - new Date(a)) / 864e5) + 1);
export const inr = (n) => '₹' + n.toLocaleString('en-IN');
export const fmtDate = (iso) => new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
export const statusOf = (b) => { const t = todayISO(); return b.start > t ? 'upcoming' : b.end < t ? 'completed' : 'active'; };
