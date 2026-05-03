import React from "react";
import LeftContent from "./LeftContent";
import RightContent from "./RightContent";

const Page1Content = () => {
  return (
    <div className="py-8 flex justify-between px-18 h-[90vh] gap-10">
      <LeftContent />
      <RightContent />
    </div>
  );
};

export default Page1Content;
