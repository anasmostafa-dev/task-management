import React from "react";
import UI_IMG from "../../assets/auth-img.png";
const AdminLayouts = ({ children }) => {
  return (
    <div className="min-h-screen w-full flex justify-center items-center bg-slate-50 p-4">
      <div className="flex w-full max-w-290 min-h-205 sm:min-h-150 md:max-h-150 bg-white border border-gray-200 rounded-3xl shadow-xl overflow-hidden">
        <div className="w-screen h-screen md:w-[60vw] p-5 md:px-12 pt-8 pb-12">
          <h2 className="text-lg font-medium text-black">Task Manager</h2>
          {children}
        </div>

        <div className="hidden md:flex w-full h-screen">
          <img src={UI_IMG} className="w-full h-full" />
        </div>
      </div>
    </div>
  );
};

export default AdminLayouts;
