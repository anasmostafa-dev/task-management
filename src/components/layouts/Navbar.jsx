import React, { useState } from "react";
import SideMenu from "./SideMenu";
import { HiOutlineX, HiOutlineMenu } from "react-icons/hi";
const Navbar = ({ activeMenu }) => {
  const [openSideMenu, setOpenSideMenu] = useState(false);
  return (
    <nav className="flex gap-5 bg-white border border-b border-gray-200/50 backdrop-blur-[2px] py-4 px-7 sticky top-0 z-50">
      <div className="flex items-center gap-4">
        <button
          className="block lg:hidden text-black p-1  cursor-pointer transition-colors"
          onClick={() => {
            setOpenSideMenu(!openSideMenu);
          }}
        >
          {openSideMenu ? (
            <HiOutlineX className="text-2xl" />
          ) : (
            <HiOutlineMenu className="text-2xl" />
          )}
        </button>
        <h2 className="text-lg font-medium text-black">Expense Tracker</h2>
      </div>

      {openSideMenu && (
        <>
          <div className="fixed top-16 left-0 h-full w-64 bg-white z-50 shadow-xl animate-in slide-in-from-left duration-300">
            <SideMenu
              className="fixed top-15 -ml-4 bg-white "
              activeMenu={activeMenu}
            />
          </div>
        </>
      )}
    </nav>
  );
};

export default Navbar;
