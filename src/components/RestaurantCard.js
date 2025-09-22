import React from "react";
import {Link} from 'react-router-dom'

const RestaurantCard = ({ info }) => {
  return (
    <Link to={`/restaurant/${info.id}`}>
      <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 p-4 w-[350px] cursor-pointer">
        <div className="flex flex-col items-start text-left">
          <img
            className="rounded-lg object-cover mb-4 w-[350px] h-[160px]"
            src={
              "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/" +
              info.cloudinaryImageId
            }
            alt={info.name}
          />

          <h2 className="text-lg font-bold text-gray-800 mb-2 truncate w-full">
            {info.name}
          </h2>

          <div className="flex items-center gap-2 mb-2">
            <span className="text-green-600">{info.avgRating}⭐</span>
            <span className="text-sm text-gray-600">{info.sla.slaString}</span>
          </div>

          <p className="text-sm text-gray-600 font-medium mb-1 truncate w-full">
            {info.cuisines.join(", ")}
          </p>
          <p className="text-sm text-gray-500 truncate w-full">{info.locality}</p>
        </div>
      </div>
    </Link>
  );
};


export default RestaurantCard