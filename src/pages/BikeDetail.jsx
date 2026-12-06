import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { BIKES, inr } from '../data';
import { BikeImage } from '../components/BikeCard';
import BookingModal from '../components/BookingModal';
import { NotFound } from './Static';

export default function BikeDetail() {
  const { id } = useParams(); // dynamic route param
  const [open, setOpen] = useState(false);
  const bike = BIKES.find((b) => b.id === id);
  if (!bike) return <NotFound />;
  return (
    <div className="container section">
      <p className="crumbs"><Link to="/bikes">← All bikes</Link></p>
      <div className="two detail">
        <BikeImage bike={bike} className="detail-img" />
        <div><span className={'tag static ' + bike.category.toLowerCase()}>{bike.category}</span><h1>{bike.name}</h1>
          <p className="big-price">{inr(bike.price)}<small> / day</small></p>
          <dl className="specs big"><div><dt>Engine</dt><dd>{bike.cc} CC</dd></div><div><dt>Mileage</dt><dd>{bike.mileage} kmpl</dd></div><div><dt>Fuel</dt><dd>{bike.fuel}</dd></div></dl>
          <p>Available in {bike.cities.join(', ')}. Includes insurance and 24/7 roadside assistance. Bring a valid licence at pick-up.</p>
          <button className="btn btn-primary" onClick={() => setOpen(true)}>Book this bike</button></div>
      </div>
      {open && <BookingModal bike={bike} onClose={() => setOpen(false)} />}
    </div>
  );
}
