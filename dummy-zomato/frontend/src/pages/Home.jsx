
import { Link } from "react-router-dom";

export default function Home(){
  return (
    <div className="hero">
      <div className="container">
        <h1>Order food from the best places near you 🍽️</h1>
        <p>Discover handpicked restaurants, curated menus, and lightning-fast delivery.</p>
        <div className="row">
          <Link to="/restaurants" className="btn">Browse Restaurants</Link>
          <Link to="/orders" className="btn ghost">My Orders</Link>
          <span className="badge">Pune</span>
        </div>
      </div>
    </div>
  )
}
