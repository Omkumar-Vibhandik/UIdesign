import React from "react";
import { ArrowRight } from "lucide-react";

const RightCardContent = (props) => {
  return (
    <div>
      {" "}
      <div className="absolute top-0 left-0 h-full w-full p-6 flex flex-col justify-between ">
        <h2 className="bg-white rounded-full h-12 w-12 flex justify-center items-center font-semibold text-2xl">
          {props.id + 1}
        </h2>
        <div>
          <p className="text-xl leading-relaxed mb-8 text-white font-medium">
            {props.desc}
          </p>
          <div className="flex justify-between">
            <butto className="bg-[#4571FE] text-white font-semibold px-8 py-3 rounded-full ">
              {props.tag}
            </butto>
            <button className="bg-[#4571FE] text-white font-semibold px-4 py-3 rounded-full">
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RightCardContent;
