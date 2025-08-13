
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../api";
import MenuItemCard from "../components/MenuItemCard";

export default function RestaurantDetail(){
  const { id } = useParams();
  const [data, setData] = useState(null);
  useEffect(()=>{ api.getRestaurant(id).then(setData); },[id]);
  if(!data) return <div className="container">Loading…</div>;
  const { restaurant, menu } = data;
  return (
    <div className="container">
      <div className="card" style={{overflow:'hidden'}}>
        <img src={restaurant.imageUrl} alt={restaurant.name} style={{height:220, width:'100%', objectFit:'cover'}}/>
        <div className="pad">
          <h2 style={{margin:'6px 0'}}>{restaurant.name}</h2>
          <p style={{color:'#c7c9d1'}}>{restaurant.cuisine} • {restaurant.city}</p>
          <span className="badge">⭐ {Number(restaurant.rating).toFixed(1)}</span>
        </div>
      </div>
      <h3 style={{margin:'18px 0 8px'}}>Menu</h3>
      <div className="menu-grid">
        {menu.map(m => <MenuItemCard key={m.id} item={m} restaurantId={restaurant.id}/>)}
      </div>
    </div>
  )
}
