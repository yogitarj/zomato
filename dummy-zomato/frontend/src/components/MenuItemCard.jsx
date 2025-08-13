
import { useCart } from "../context/CartContext";

export default function MenuItemCard({item, restaurantId}){
  const { add } = useCart();
  return (
    <div className="card">
      <img src={item.imageUrl} alt={item.name}/>
      <div className="pad">
        <div className="row" style={{justifyContent:'space-between'}}>
          <h4 style={{margin:'6px 0'}}>{item.name}</h4>
          <span className="price">₹{Number(item.price).toFixed(2)}</span>
        </div>
        <p style={{color:'#b6b8be', minHeight:42}}>{item.description}</p>
        <div className="row">
          <span className="badge">{item.veg ? 'VEG' : 'NON-VEG'}</span>
          <button className="btn" onClick={()=>add({
            restaurantId, menuItemId:item.id, name:item.name, price:item.price, imageUrl:item.imageUrl
          })}>Add</button>
        </div>
      </div>
    </div>
  )
}
