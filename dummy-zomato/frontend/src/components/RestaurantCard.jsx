
import { Link } from 'react-router-dom';

export default function RestaurantCard({r}){
  return (
    <div className="card">
      <img src={r.imageUrl} alt={r.name}/>
      <div className="pad">
        <div className="row" style={{justifyContent:'space-between'}}>
          <h3 style={{margin:'6px 0'}}>{r.name}</h3>
          <span className="badge">⭐ {Number(r.rating).toFixed(1)}</span>
        </div>
        <p style={{margin:'4px 0', color:'#c7c9d1'}}>{r.cuisine} • {r.city}</p>
        <div className="row">
          <Link className="btn" to={`/restaurants/${r.id}`}>View Menu</Link>
          <span className="badge">Fast Delivery</span>
        </div>
      </div>
    </div>
  )
}
