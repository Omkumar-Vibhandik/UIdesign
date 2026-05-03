import React from "react";
import RightCardContent from "./RightCardContent";

const RightCard = (props) => {
  return (
    <div className="h-full w-80 overflow-hidden relative rounded-4xl shrink-0">
      <img
        src={props.img}
        alt="Image"
        className="h-full w-full object-cover brightness-55"
      />
      <RightCardContent tag={props.tag}  id={props.id} desc={props.desc} />
    </div>
  );
};

export default RightCard;
