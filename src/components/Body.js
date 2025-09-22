import React, { useEffect, useState } from "react";
import RestaurantCard from "./RestaurantCard";
import ShimmerCard from "./Shimmer";

const Body = () => {
  const [restaurant, setRestaurantList] = useState([]);

  const getRestaurantData = async () => {
    const body = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=25.59430&lng=85.13520&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
    );
    const json = await body.json();
    const restaurants =
      json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];
    setRestaurantList(restaurants);
  };

  useEffect(() => {
    getRestaurantData();
  }, []);

  return (
    <div className="container mx-auto px-4">
      <h1 className="text-2xl font-bold text-gray-800 m-6 px-2 text-left">
        Top Restaurant Chains in Patna
      </h1>

      <div className="grid grid-cols-1 grid-cols-4 gap-6">
        {restaurant.length === 0
          ? <>
              <ShimmerCard />
              <ShimmerCard />
              <ShimmerCard />
              <ShimmerCard />
              <ShimmerCard />
              <ShimmerCard />
              <ShimmerCard />
              <ShimmerCard />
            </>
          : restaurant.map((res) => (
              <RestaurantCard key={res.info.id} info={res.info} />
            ))}
      </div>
    </div>
  );
};

export default Body;
