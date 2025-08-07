import React from "react";

const Footer = ({setDark,dark}) => {
  return (
    <>
    <div className={` flex justify-around h-16 items-center fixed-bottom-0 ${dark ? 'bg-slate-900' : 'bg-slate-800'}`}>
      <div className="logo font-bold text-white text-2xl mx-4">
        <span className="text-green-700">&lt;</span>
        Pass
        <span className="text-green-700">ify/&gt;</span>
      </div>
      <div className="text-white mx-4">Created by Rythem Sood</div>
    </div>
    </>
  );
};

export default Footer;
