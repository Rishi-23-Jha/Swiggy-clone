import React from 'react'
import { useSelector } from 'react-redux'
import {Link} from 'react-router-dom'

const Header = () => {
const cartItems = useSelector(store => store.cart.items);
console.log(cartItems)

  return (
    <div className="flex justify-between items-center px-8 py-4 shadow-md">
      
     
      <div className="flex items-center space-x-3">
       <Link to= '/'>
        <img 
          src="https://1000logos.net/wp-content/uploads/2021/05/Swiggy-emblem.png" 
          alt="Swiggy logo" 
          className="h-14 w-auto object-contain"
        /></Link>
      
      </div>

   
      <ul className="flex items-center space-x-6 text-gray-700 font-medium">
       <Link to='/'>
        <li className="hover:text-orange-500 cursor-pointer transition" >Home</li>
        </Link>
      <Link to= '/about'>
        <li className="hover:text-orange-500 cursor-pointer transition" >About</li>
      </Link>
        <li className="hover:text-orange-500 cursor-pointer transition">Offers</li>
        <Link to='/cart'>
        <li className="hover:text-orange-500 cursor-pointer transition">Cart- {cartItems.length}</li></Link>
      </ul>
    </div>
  )
}

export default Header
