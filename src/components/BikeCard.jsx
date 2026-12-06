import { useState, memo } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { inr } from '../data';
import BookingModal from './BookingModal';

export function BikeImage({ bike, className }) {
  const [broken, setBroken] = useState(false);
  return broken
    ? <div className={'img-fallback ' + className}><span>🏍</span>{bike.name}</div>
    : <img className={className} src={`/images/${bike.img}`} alt={bike.name} loading="lazy" onError={() => setBroken(true)} />;
}

function BikeCard({ bike }) {
  const { favs, toggleFav } = useApp();
  const [booking, setBooking] = useState(false);
  const saved = favs.includes(bike.id);
  return (
    <article className="card">
      <div className="card-media">
        <BikeImage bike={bike} className="card-img" />
        <span className={'tag ' + bike.category.toLowerCase()}>{bike.category}</span>
        <button className={'heart' + (saved ? ' on' : '')} aria-pressed={saved} aria-label={saved ? 'Remove from saved' : 'Save bike'} onClick={() => toggleFav(bike.id)}>{saved ? '♥' : '♡'}</button>
        <span className="price">{inr(bike.price)}<small>/day</small></span>
      </div>
      <div className="card-body">
        <h3><Link to={`/bikes/${bike.id}`}>{bike.name}</Link></h3>
        <span className="chip ok">Available</span>
        <dl className="specs">
          <div><dt>Engine</dt><dd>{bike.cc} CC</dd></div><div><dt>Mileage</dt><dd>{bike.mileage} kmpl</dd></div>
          <div><dt>Fuel</dt><dd>{bike.fuel}</dd></div><div><dt>Cities</dt><dd>{bike.cities.length}</dd></div>
        </dl>
        <button className="btn btn-dark block" onClick={() => setBooking(true)}>Book now</button>
      </div>
      {booking && <BookingModal bike={bike} onClose={() => setBooking(false)} />}
    </article>
  );
}
export default memo(BikeCard);
