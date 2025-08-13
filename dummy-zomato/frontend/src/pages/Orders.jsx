
import { useEffect, useState } from "react";
import { api } from "../api";
import { useSearchParams } from "react-router-dom";

export default function Orders(){
  const [list, setList] = useState([]);
  const [params] = useSearchParams();
  useEffect(()=>{ api.getOrders().then(setList); },[]);
  const highlightId = params.get('id');
  return (
    <div className="container">
      <h2>Orders</h2>
      {!list.length ? <p>No orders yet.</p> : (
        <div className="grid">
          {list.slice().reverse().map(o=>(
            <div key={o.id} className="card" style={{borderColor: String(o.id)===highlightId ? '#e23744' : '#25262b'}}>
              <div className="pad">
                <div className="row" style={{justifyContent:'space-between'}}>
                  <strong>Order #{o.id}</strong>
                  <span className="badge">₹{Number(o.total).toFixed(2)}</span>
                </div>
                <div style={{color:'#bfc2c9'}}>By {o.customerName} • {new Date(o.createdAt).toLocaleString()}</div>
                <div className="row" style={{marginTop:8, gap:8}}>
                  {(o.items||[]).map(i=>(
                    <span key={i.id} className="badge">{i.menuItem?.name || ('Item #' + i.menuItemId)} × {i.quantity}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
