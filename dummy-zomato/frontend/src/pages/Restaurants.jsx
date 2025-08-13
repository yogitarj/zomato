
import { useEffect, useState } from "react";
import { api } from "../api";
import RestaurantCard from "../components/RestaurantCard";

export default function Restaurants(){
  const [list, setList] = useState([]);
  const [term, setTerm] = useState('');
  useEffect(()=>{ api.getRestaurants().then(setList); },[]);
  const filtered = list.filter(r => [r.name, r.cuisine, r.city].join(' ').toLowerCase().includes(term.toLowerCase()));
  return (
    <div className="container">
      <div className="row" style={{margin:'14px 0'}}>
        <input className="search" placeholder="Search restaurants, cuisines..." value={term} onChange={e=>setTerm(e.target.value)} />
        <span className="kbd">⌘K</span>
      </div>
      <div className="grid grid-3">
        {filtered.map(r => <RestaurantCard key={r.id} r={r}/>)}
      </div>
    </div>
  )
}
