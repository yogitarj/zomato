
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar(){
  const { items } = useCart();
  const nav = useNavigate();
  return (
    <div className="nav">
      <div className="inner container">
        <Link to="/" className="logo">Dummy <span>Zomato</span></Link>
        <div className="row" style={{marginLeft:'auto', gap:12}}>
          <NavLink to="/restaurants" className="badge">Restaurants</NavLink>
          <NavLink to="/orders" className="badge">Orders</NavLink>
          <button className="btn ghost" onClick={()=>nav('/cart')}>Cart ({items.length})</button>
        </div>
      </div>
    </div>
  )
}
