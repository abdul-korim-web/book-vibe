import { Button } from "@heroui/react";
import React from "react";

const Hero = () => {
  return (
    <div className="flex flex-col py-10 px-5 gap-7  bg-[#131313]/5 md:flex-row  md:py-[100px] md:items-center md:px-[200px] ">
      <div className="order-2 flex flex-col space-y-3 md:order-1 md:max-w-[50%]  ">
        <h2 className="font-bold text-[30px] md:text-[50px] ">Books to freshen up your bookshelf</h2>
        <Button className="p-[22px]  rounded-[8px] text-white bg-[#23BE0A] font-semibold text-[18px]  ">
          View The List
        </Button>
      </div>
      <div className="order-1 max-w-[300px] mx-auto md:order-2  ">
        <img src="./images/heroBook.png" alt="" />
      </div>
    </div>
  );
};

export default Hero;
