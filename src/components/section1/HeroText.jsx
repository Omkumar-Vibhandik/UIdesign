import React from "react";
import ArrowBottom from "./ArrowBottom";

const HeroText = () => {
  return (
    <div className="h-full w-1/3 flex flex-col justify-between mt-23 ">
      <div className="p-4">
        <h3 className="text-[3.5rem] font-bold leading-[1.1]">
          Prospective <br />
          <span className="text-[#4571FE]">Customer</span>
          <br />
          Segmentations
        </h3>
        <p className="text-lg mt-5 font-medium text-gray-500">
          Discover the power of targeted marketing with our advanced customer
          segmentation tools.
        </p>
      </div>
      <ArrowBottom />
    </div>
  );
};

export default HeroText;
