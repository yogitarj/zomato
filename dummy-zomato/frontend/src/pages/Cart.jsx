
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { api } from "../api";
import { useNavigate } from "react-router-dom";

export default function Cart(){
  const { items, updateQty, remove, total, clear } = useCart();
  const [form, setForm] = useState({customerName:'Guest User', address:'MG Road, Pune', phone:'9999999999'});
  const nav = useNavigate();

  const placeOrder = async () => {
    if(items.length===0) return;
    const payload = {
      ...form,
      items: items.map(i => ({ restaurantId:i.restaurantId, menuItemId:i.menuItemId, quantity:i.qty }))
    };
    const result = await api.placeOrder(payload);
    clear();
    nav(`/orders?id=${result.id}`);
  };

  return (
    <div className="container">
      <h2>Cart</h2>
      {items.length===0 ? <p>Your cart is empty.</p> : (
        <div className="card">
          <div className="pad">
            {items.map(it=>(
              <div key={it.menuItemId} className="row" style={{justifyContent:'space-between', marginBottom:10}}>
                <div className="row">
                  <img src={it.imageUrl} alt="" style={{width:56, height:56, objectFit:'cover', borderRadius:8}}/>
                  <div>
                    <div style={{fontWeight:700}}>{it.name}</div>
                    <div className="muted">₹{Number(it.price).toFixed(2)}</div>
                  </div>
                </div>
                <div className="row">
                  <button className="btn ghost" onClick={()=>updateQty(it.menuItemId, it.qty-1)}>-</button>
                  <span style={{minWidth:30, textAlign:'center'}}>{it.qty}</span>
                  <button className="btn ghost" onClick={()=>updateQty(it.menuItemId, it.qty+1)}>+</button>
                  <button className="btn" onClick={()=>remove(it.menuItemId)}>Remove</button>
                </div>
              </div>
            ))}
            <hr style={{borderColor:'#2b2c31'}}/>
            <div className="row" style={{justifyContent:'space-between'}}>
              <strong>Total</strong>
              <div className="price">₹{Number(total).toFixed(2)}</div>
            </div>
          </div>
        </div>
      )}

      <h3 style={{marginTop:20}}>Delivery Details</h3>
      <div className="card"><div className="pad">
        <div className="grid" style={{gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))'}}>
          <input className="search" placeholder="Name" value={form.customerName} onChange={e=>setForm({...form, customerName:e.target.value})}/>
          <input className="search" placeholder="Phone" value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})}/>
          <input className="search" placeholder="Address" value={form.address} onChange={e=>setForm({...form, address:e.target.value})}/>
        </div>
        <div className="row" style={{marginTop:12}}>
          <button disabled={!items.length} className="btn" onClick={placeOrder}>Place Order</button>
        </div>
      </div></div>
    </div>
  )
}
