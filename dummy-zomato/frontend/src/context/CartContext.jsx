
import React, {createContext, useContext, useMemo, useState} from 'react';
const CartCtx = createContext();
export const useCart = () => useContext(CartCtx);

export default function CartProvider({children}){
  const [items, setItems] = useState([]);
  const add = it => {
    setItems(prev=>{
      const idx = prev.findIndex(p=>p.menuItemId===it.menuItemId);
      if(idx>-1){ const copy=[...prev]; copy[idx]={...copy[idx], qty:copy[idx].qty+1}; return copy; }
      return [...prev, {...it, qty:1}];
    });
  };
  const remove = id => setItems(prev=>prev.filter(p=>p.menuItemId!==id));
  const updateQty = (id, q) => setItems(prev=>prev.map(p=>p.menuItemId===id?{...p, qty: Math.max(1,q)}:p));
  const clear = () => setItems([]);
  const total = useMemo(()=>items.reduce((s,i)=>s+i.price*i.qty,0),[items]);
  return <CartCtx.Provider value={{items, add, remove, updateQty, clear, total}}>{children}</CartCtx.Provider>
}
