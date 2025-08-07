import "./App.css";
import { useState } from "react";
import Footer from "./components/Footer";
import Manager from "./components/Manager";
import DarkManager from "./components/DarkManager";
import Navbar from "./components/Navbar";

function App() {
  const [dark, setDark] = useState(false);

  return (
    <>
      <div className="min-h-screen flex flex-col">
        <Navbar setDark={setDark} dark={dark} />

        {dark ? (
          <div className=" flex-1 bg-black bg-[radial-gradient(100%_50%_at_50%_0%,rgba(0,163,255,0.13)_0,rgba(0,163,255,0)_50%,rgba(0,163,255,0)_100%)]">
            <DarkManager />
          </div>
        ) : (
          <div className=" flex-1 bg-green-50 bg-[radial-gradient(100%_50%_at_50%_0%,rgba(0,163,255,0.13)_0,rgba(0,163,255,0)_50%,rgba(0,163,255,0)_100%)]">
            <Manager />
          </div>
        )}

        <Footer setDark={setDark} dark={dark} />
      </div>
    </>
  );
}

export default App;
