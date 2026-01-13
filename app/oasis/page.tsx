import Image from "next/image";
import React from "react";
import Hero from "./components/hero";
import About from "./components/about";
import Second from "./components/second";

const ArticMonkeys = () => {
  return (
    <div className="bg-[#F8F7F1] text-[#505050] min-h-screen relative">
      <Hero/>
      {/* <About/> */}
      <Second/>
    </div>
  );
};

export default ArticMonkeys;
