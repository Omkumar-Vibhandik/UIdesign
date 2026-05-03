import React from "react";
import RightCard from "./RightCard";

const RightContent = (props) => {
  return (
    <div
      id="right"
      className="h-full flex flex-nowrap gap-5 w-3/4 p-6 overflow-x-auto"
    >
      {props.users.map(function (user, idx) {
        return (
          <RightCard
            key={idx}
            id={idx}
            img={user.img}
            tag={user.tag}
            desc={user.intro}
          />
        );
      })}
    </div>
  );
};

export default RightContent;
