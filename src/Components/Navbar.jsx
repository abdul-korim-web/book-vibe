import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Button } from "@heroui/react";
import { FaBarsStaggered } from "react-icons/fa6";
import { FaRegWindowClose } from "react-icons/fa";
import "../css/active.css"
const Navbar = () => {
  const navItems = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "Listed Books",
      path: "/listedbooks",
    },
    {
      name: "Pages to Read",
      path: "/pagerepote",
    },
  ];
  const [open, setOpen] = useState(false);
  const navigaie = useNavigate()
  return (
    <div>
      <nav className="flex justify-between mt-[20px] px-[30px] md:mt-[30px]  border-b-2 pb-2 md:pb-5">
        <div>
          <h2 className="font-bold text-[28px] text-[#131313] cursor-pointer " onClick={()=>navigaie(`/`)}>Book Vibe</h2>
        </div>

        <ul className="hidden md:flex items-center space-x-[33px] ">
          {navItems?.map((item) => (
            <li key={item?.name}>
              <NavLink to={item?.path} className=" text-[#131313] text-[18px]  ">{item?.name}</NavLink>
            </li>
          ))}
        </ul>
        <div className="hidden md:flex items-center space-x-2">
          <Button className="p-[22px]  rounded-[8px] text-white bg-[#23BE0A] font-semibold text-[18px]  ">Sign In</Button>
          <Button className="p-[22px]  rounded-[8px] text-white bg-[#59c6d2] font-semibold text-[18px]  ">Sign Up</Button>
        </div>
        {/* phone navigation icon  */}
        <button className="md:hidden" onClick={()=> setOpen(!open) }>{open ? <FaRegWindowClose className="  md:hidden text-red-600 p-[5px] text-4xl "/> :<FaBarsStaggered className="md:hidden text-3xl"/>}</button>
      </nav>
      {open ? (<div className="w-full px-4 py-4">
  <ul className="flex flex-col gap-4 text-[16px] font-medium text-gray-700 mb-6">
    {navItems?.map((item) => (
      <li
        key={item?.name}
        className="cursor-pointer py-2 border-b border-gray-200 hover:text-[#23BE0A] transition duration-200"
      >
       <NavLink to={item?.path}>{item?.name}</NavLink>
      </li>
    ))}
  </ul>

  <div className="flex flex-col gap-3">
    <button className="w-full py-3 rounded-lg text-white bg-[#23BE0A] font-semibold text-[16px] active:scale-95 transition">
      Sign In
    </button>
    <button className="w-full py-3 rounded-lg text-white bg-[#59c6d2] font-semibold text-[16px] active:scale-95 transition">
      Sign Up
    </button>
  </div>
</div> ) : ""}
    </div>
  );
};

export default Navbar;
