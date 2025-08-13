
const base = import.meta.env.VITE_API_BASE || '/api';
export const api = {
  async getRestaurants(){ const r = await fetch(`${base}/restaurants`); return r.json(); },
  async getRestaurant(id){ const r = await fetch(`${base}/restaurants/${id}`); return r.json(); },
  async placeOrder(payload){ 
    const r = await fetch(`${base}/orders`, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload)});
    return r.json();
  },
  async getOrders(){ const r = await fetch(`${base}/orders`); return r.json(); },
}
