import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { addItems } from "../utils/cartSlice";

const RestaurantMenu = () => {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState({});
  const [menuItems, setMenuItems] = useState([]);

  async function getRestaurantInfo() {
    const data = await fetch(
      `https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=25.59430&lng=85.13520&restaurantId=${id}`
    );
    const json = await data.json();

    setRestaurant(json.data.cards[2].card.card.info);

    const items = [];
    const regularCards =
      json.data.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards || [];

    regularCards.forEach((card) => {
      if (card.card?.card?.itemCards) {
        card.card.card.itemCards.forEach((menuItem) => {
          items.push(menuItem.card.info);
        });
      }
    });

    setMenuItems(items);
  }

  useEffect(() => {
    getRestaurantInfo();
  }, []);

  const dispatch = useDispatch();

  const addFoodItem = (item) => {
    dispatch(addItems(item))
  }
  return (
    <div className="max-w-4xl mx-auto px-6 py-10 bg-gray-50 min-h-screen m-5">
      <div className="mb-12 text-center">
        <img
          src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_400,h_250,c_fit/${restaurant.cloudinaryImageId}`}
          alt={restaurant.name}
          className="mx-auto rounded-xl shadow-lg w-full max-w-lg h-[250px] object-cover"
        />

        <h1 className="text-3xl font-bold text-gray-900 mt-6">
          {restaurant.name}
        </h1>
        <p className="text-gray-600 text-lg">{restaurant.locality}</p>
        <p className="text-gray-700 font-medium mt-2">
          Price for two :{" "}
          <span className="text-green-600">{restaurant.costForTwoMessage}</span>
        </p>
      </div>

      
      <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
        Menu
      </h2>

      <div className="space-y-6">
        {menuItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-sm p-5 border border-gray-100 hover:shadow-md transition duration-200"
          >
            <h3 className="text-lg font-semibold text-gray-900">
              {item.name}
            </h3>
            <p className="text-gray-600 mt-2 text-sm">
              {item.description || "No description available"}
            </p>
            <button className="bg-green-300 p-3 m-3 rounded-lg" onClick={() => addFoodItem(item)}> Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RestaurantMenu;
