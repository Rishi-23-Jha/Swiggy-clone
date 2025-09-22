import React from "react";

const ShimmerCard = () => {
  return (
    <div className="bg-gray-100 rounded-xl shadow-md animate-pulse p-4 w-[350px] h-[260px]">
      <div className="rounded-lg bg-gray-300 w-full h-[160px] mb-4"></div>
      <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
      <div className="h-3 bg-gray-300 rounded w-1/2 mb-2"></div>
      <div className="h-3 bg-gray-300 rounded w-2/3"></div>
    </div>
  );
};

export default ShimmerCard;
