import { useState, useMemo, useRef, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import BikeCard from '../components/BikeCard';
import { BIKES, CITIES, CATEGORIES } from '../data';
import { useApp } from '../context/AppContext';
import useDebounce from '../hooks/useDebounce';

export default function Browse() {
  const [params, setParams] = useSearchParams();
  const { favs } = useApp();
  const [cat, setCat] = useState('All');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('recommended');
  const [savedOnly, setSavedOnly] = useState(false);
  const city = params.get('city') || 'All';
  const q = useDebounce(query);
  const searchRef = useRef(null);
  useEffect(() => { searchRef.current?.focus(); }, []);

  const inCity = useMemo(() => BIKES.filter((b) => city === 'All' || b.cities.includes(city)), [city]);
  const counts = useMemo(() => Object.fromEntries(CATEGORIES.map((c) => [c, inCity.filter((b) => b.category === c).length])), [inCity]);
  const list = useMemo(() => {
    let r = BIKES.filter((b) => (cat === 'All' || b.category === cat) && (city === 'All' || b.cities.includes(city))
      && b.name.toLowerCase().includes(q.trim().toLowerCase()) && (!savedOnly || favs.includes(b.id)));
    if (sort === 'low') r = [...r].sort((a, b) => a.price - b.price);
    if (sort === 'high') r = [...r].sort((a, b) => b.price - a.price);
    if (sort === 'mileage') r = [...r].sort((a, b) => b.mileage - a.mileage);
    return r;
  }, [cat, city, q, sort, savedOnly, favs]);
  const reset = () => { setCat('All'); setQuery(''); setSort('recommended'); setSavedOnly(false); setParams({}); };

  return (
    <>
      <section className="page-hero"><h1>Find your perfect ride</h1><p>Browse the full fleet. Pick your city, pick your style.</p></section>
      <div className="container section-tight">
        <div className="tabs" role="tablist">
          {['All', ...CATEGORIES].map((c) => (<button key={c} role="tab" aria-selected={cat === c} className={cat === c ? 'on' : ''} onClick={() => setCat(c)}>{c === 'All' ? 'All bikes' : c.endsWith('s') ? c : c + 's'}<i>{c === 'All' ? inCity.length : counts[c]}</i></button>))}
        </div>
        <div className="filters">
          <input ref={searchRef} type="search" placeholder="Search by bike name…" aria-label="Search bikes" value={query} onChange={(e) => setQuery(e.target.value)} />
          <select aria-label="City" value={city} onChange={(e) => (e.target.value === 'All' ? setParams({}) : setParams({ city: e.target.value }))}><option value="All">All cities</option>{CITIES.map((c) => <option key={c.name}>{c.name}</option>)}</select>
          <select aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value)}><option value="recommended">Recommended</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="mileage">Best mileage</option></select>
        </div>
        <div className="meta"><span>Showing {list.length} of {BIKES.length} bikes</span>
          <div><button className={'link-btn' + (savedOnly ? ' on' : '')} aria-pressed={savedOnly} onClick={() => setSavedOnly(!savedOnly)}>♥ Saved ({favs.length})</button><button className="link-btn" onClick={reset}>Reset filters</button></div></div>
        {list.length ? <div className="grid">{list.map((b) => <BikeCard key={b.id} bike={b} />)}</div>
          : <div className="empty"><h3>No bikes match these filters</h3><p>Try another city or clear the search.</p><button className="btn btn-primary" onClick={reset}>Reset filters</button></div>}
      </div>
    </>
  );
}
