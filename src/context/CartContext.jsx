import axios from "axios";
import { createContext, useState } from "react";

export const cartContext = createContext(null);

export default function CartContextProvider({ children }) {
  const [counter, setCounter] = useState(0);
  
  async function addProduct(productId) {
    return axios.post(`https://ecommerce.routemisr.com/api/v1/cart`, { productId }, {headers: {token:localStorage.getItem("token")}
    }).then(({data})=>  data).catch(error => error)
  }
  // Update Quantity
  async function updateCartQuantity(productId , count) {
    return axios.put(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`, { count }, {headers: {token:localStorage.getItem("token")}
    }).then(({data})=>  data).catch(error => error)
  }
  // delete item from cart APi

    async function deleteProductFromCart(productId) {
    return axios.delete(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`, {headers: {token:localStorage.getItem("token")}
    }).then(({data})=>  data).catch(error => error)
  }

  async function getUserCart() {
    return axios.get(`https://ecommerce.routemisr.com/api/v1/cart`,  {headers: {token:localStorage.getItem("token")}
    }).then(({data})=>  data).catch(error => error)
  }
  
  // create order

  async function pay(cartId, shippingAddress) {
      
    return axios.post(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=http://localhost:3000/`, { shippingAddress }, {headers: {token:localStorage.getItem("token")}
    }).then(({data})=>  data).catch(error => error)
  }


 
 

  return <cartContext.Provider value={
    { counter, setCounter, addProduct, getUserCart, deleteProductFromCart, updateCartQuantity,pay }}>
      {children}
    </cartContext.Provider>
  ;
}
