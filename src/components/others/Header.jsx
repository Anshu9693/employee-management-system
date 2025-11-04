import React from "react";

const Header = () => {
  return (
    <div className="flex items-center justify-between h-15 bg-[#505050] text-white px-10">
      <div className="leading-[]">
        <h1 className="text-xl font-mediul">hellow</h1> <span className="text-2xl font-bold">anshu 👋</span>
      </div>
      <button className="px-3 py-2 bg-amber-900 rounded-md" >Log Out</button>
    </div>
  );
};

export default Header;
