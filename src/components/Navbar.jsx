import React from "react";

const Navbar = ({setDark,dark}) => {
  const setMode = () => {
    setDark(!dark);
  };

  return (
    <nav className= {` ${dark ? 'bg-slate-900' : 'bg-slate-800'}  text-white`}>
      <div className="mycontainer flex justify-between items-center px-4 py-8 h-10">
        <div className="logo font-bold text-white text-2xl">
          <span className="text-green-700">&lt;</span>
          Pass
          <span className="text-green-700">ify/&gt;</span>
        </div>
          <div className="flex gap-10">
          <label className="md:inline-flex mt-2 flex flex-col items-center md:me-5 cursor-pointer">
            <input
              type="checkbox"
              defaultValue
              className="sr-only peer"
              onChange={setMode}
            />
            <div className="relative w-11 h-6 bg-gray-200 rounded-full peer dark:bg-gray-700 peer-focus:ring-4 peer-focus:ring-green-300 dark:peer-focus:ring-green-800 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-gray-500 dark:peer-checked:bg-gray-500" />
            <span className="md:ms-3 text-sm font-medium text-gray-900 dark:text-gray-300">
              Dark Mode
            </span>
          </label>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
