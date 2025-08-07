import { useRef, useState, useEffect } from "react";
import React from "react";
import { ToastContainer, toast, Slide } from "react-toastify";
import { v4 as uuid } from "uuid";

const DarkManager = () => {
  const ref = useRef();
  const passwordRef = useRef();
  const [form, setform] = useState({ site: "", username: "", password: "" });

  const [passwordArray, setPasswordArray] = useState([]);

  useEffect(() => {
    let passwords = localStorage.getItem("password");

    if (passwords) {
      setPasswordArray(JSON.parse(passwords));
    }
  }, []);

  const copyText = (text) => {
    toast.success("Text Copied!", {
      position: "top-right",
      autoClose: 1000,
      hideProgressBar: true,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Slide,
    });
    navigator.clipboard.writeText(text);
  };

  const showPassword = () => {
    if (ref.current.src.includes("icons/hide.png")) {
      ref.current.src = "icons/eye.png";
      passwordRef.current.type = "password";
    } else {
      ref.current.src = "icons/hide.png";
      passwordRef.current.type = "text";
    }
  };

  const savePassword = () => {
    if (!form || typeof form !== "object" || Object.keys(form).length === 0) {
      console.error("Cannot save: Form data is empty or invalid.");
      toast.error("Please fill in all the details before saving.");
      return;
    }

    const requiredFields = ["site", "username", "password"]; // <--- CUSTOMIZE THIS ARRAY
    for (const field of requiredFields) {
      if (!form.hasOwnProperty(field) || String(form[field]).trim() === "") {
        console.error(`Cannot save: Missing or empty field - ${field}`);
        toast.error(`Please provide a value for ${field}.`, {
          position: "top-right",
          autoClose: 1000,
          hideProgressBar: true,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
          transition: Slide,
        });
        return;
      }
    }

    setPasswordArray([...passwordArray, { ...form, id: uuid() }]);
    localStorage.setItem(
      "password",
      JSON.stringify([...passwordArray, { ...form, id: uuid() }])
    );
    toast.success(`Password Saved Successfully!`, {
      position: "top-right",
      autoClose: 1000,
      hideProgressBar: true,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Slide,
    });
    setform({ site: "", username: "", password: "" });
  };

  const deletePassword = (id) => {
    let c = confirm("Do you really want to delete this password?");
    if (c) {
      setPasswordArray(passwordArray.filter((item) => item.id != id));
      localStorage.setItem(
        "password",
        JSON.stringify(passwordArray.filter((item) => item.id != id))
      );
      toast.success(`Password Deleted Successfully!`, {
        position: "top-right",
        autoClose: 1000,
        hideProgressBar: true,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Slide,
      });
    }
  };

  const editPassword = (id) => {
    setform(passwordArray.filter((item) => item.id === id)[0]);

    setPasswordArray(passwordArray.filter((item) => item.id != id));
  };

  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={1000}
        hideProgressBar
        newestOnTop
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        transition="Slide"
      />
      <div className="absolute top-0 z-[-2] h-screen w-screen bg-black bg-[radial-gradient(100%_50%_at_50%_0%,rgba(0,163,255,0.13)_0,rgba(0,163,255,0)_50%,rgba(0,163,255,0)_100%)]"></div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-white mt-10">
          <span className="text-green-600">&lt;</span>
          Pass
          <span className="text-green-600">ify/&gt;</span>
        </h1>
        <p className="text-green-900 text-base sm:text-lg text-center mb-6 sm:mb-8">
          Your own password manager
        </p>

        <div className="text-white flex flex-col items-center justify-center p-2 sm:p-4 gap-4 sm:gap-6 lg:gap-8">
          <input
            placeholder="Enter Website URL"
            type="text"
            name="site"
            className="rounded-full border-2 border-green-800 w-full p-2 sm:p-3 py-1 text-sm sm:text-base"
            value={form.site}
            onChange={handleChange}
          />
          <div className="flex flex-col sm:flex-row w-full justify-between gap-4 sm:gap-6 lg:gap-8">
            <input
              placeholder="Enter Username"
              type="text"
              name="username"
              className="rounded-full border-2 border-green-800 p-2 sm:p-3 w-full py-1 text-sm sm:text-base"
              value={form.username}
              onChange={handleChange}
            />
            <div className="relative w-full">
              <input
                ref={passwordRef}
                placeholder="Enter Password"
                type="password"
                name="password"
                className="rounded-full border-2 border-green-800 p-2 sm:p-3 w-full py-1 pr-10 sm:pr-12 text-sm sm:text-base"
                value={form.password}
                onChange={handleChange}
              />
              <span
                className="absolute invert right-2 sm:right-3 top-1/2 transform -translate-y-1/2 cursor-pointer"
                onClick={showPassword}
              >
                <img
                  className="w-5 h-5 sm:w-6 sm:h-6"
                  src="icons/eye.png"
                  alt="eye"
                  ref={ref}
                />
              </span>
            </div>
          </div>
          <button
            onClick={savePassword}
            className="flex justify-center items-center bg-green-800 hover:bg-green-700 transition-colors duration-200 ease-in rounded-full w-fit p-2 px-4 sm:p-2 sm:px-4 gap-2 border-2 border-gray-600 text-sm sm:text-base font-medium"
          >
            <lord-icon
              src="https://cdn.lordicon.com/efxgwrkc.json"
              trigger="hover"
            ></lord-icon>
            Save Password
          </button>
        </div>

        <div className="passwords mt-6 sm:mt-8">
          <h2 className="text-white text-lg sm:text-xl font-bold text-center mb-3 sm:mb-4">
            Your Passwords
          </h2>
          {passwordArray.length === 0 && (
            <div className="text-center mt-5 text-gray-400 text-sm sm:text-base">No Passwords to show</div>
          )}
          {passwordArray.length !== 0 && (
            <div className="overflow-x-auto">
              <table className="table-auto w-full rounded-md overflow-hidden min-w-full">
                <thead className="bg-green-950 text-white">
                  <tr>
                    <th className="py-2 px-2 sm:px-4 text-xs sm:text-sm lg:text-base">Site</th>
                    <th className="py-2 px-2 sm:px-4 text-xs sm:text-sm lg:text-base">Username</th>
                    <th className="py-2 px-2 sm:px-4 text-xs sm:text-sm lg:text-base">Password</th>
                    <th className="py-2 px-2 sm:px-4 text-xs sm:text-sm lg:text-base">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-slate-300 hover:bg-slate-400 transition-colors duration-200">
                  {passwordArray.map((item, index) => {
                    return (
                      <tr key={index}>
                        <td className="text-center border-2 border-white py-2 px-1 sm:px-2">
                          <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 lg:gap-4">
                            <a
                              href={item.site}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs sm:text-sm lg:text-base break-all hover:text-blue-700 underline"
                            >
                              {item.site}
                            </a>
                            <img
                              className="w-4 h-4 sm:w-5 sm:h-5 cursor-pointer flex-shrink-0"
                              src="icons/copy.png"
                              alt="Copy site"
                              onClick={() => {
                                copyText(item.site);
                              }}
                            />
                          </div>
                        </td>
                        <td className="text-center border-2 border-white py-2 px-1 sm:px-2">
                          <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2">
                            <span className="text-xs sm:text-sm lg:text-base break-all">{item.username}</span>
                            <img
                              className="w-4 h-4 sm:w-5 sm:h-5 cursor-pointer flex-shrink-0"
                              src="icons/copy.png"
                              alt="Copy username"
                              onClick={() => {
                                copyText(item.username);
                              }}
                            />
                          </div>
                        </td>

                        <td className="text-center border-2 border-white py-2 px-1 sm:px-2">
                          <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2">
                            <span className="text-xs sm:text-sm lg:text-base break-all">{item.password}</span>
                            <img
                              className="w-4 h-4 sm:w-5 sm:h-5 cursor-pointer flex-shrink-0"
                              src="icons/copy.png"
                              alt="Copy password"
                              onClick={() => {
                                copyText(item.password);
                              }}
                            />
                          </div>
                        </td>
                        <td className="text-center border-2 border-white py-2 px-1 sm:px-2">
                          <div className="flex justify-center gap-2 sm:gap-3 lg:gap-5">
                            <span className="text-xs sm:text-[13px] flex flex-col items-center">
                              <img
                                className="w-4 h-4 sm:w-5 sm:h-5 cursor-pointer mb-1"
                                src="icons/edit.png"
                                alt=""
                                onClick={() => editPassword(item.id)}
                              />
                              Edit
                            </span>
                            <span className="text-xs sm:text-[13px] flex flex-col items-center">
                              <img
                                className="w-4 h-4 sm:w-5 sm:h-5 cursor-pointer mb-1"
                                src="icons/delete.png"
                                alt="delete"
                                onClick={() => deletePassword(item.id)}
                              />
                              Delete
                            </span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default DarkManager;
