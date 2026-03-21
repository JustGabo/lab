import React from "react";
import FloatingLines from "./floating-lines";
import NetPilotHero from "./net-pilot-hero";
import Navbar from "./navbar";
import Features from "./features";
import MagicBento from "./MagicBento";
import NetPilotFooter from "./net-pilot-footer";
import WhyToChooseUs from "./why-to-choose";

const NetPilotContent = () => {
  return (
    <div className="relative h-full w-full min-h-screen">
      <Navbar/>
      {/* <div className="absolute top-0 inset-0">
        <FloatingLines
          enabledWaves={["top", "middle", "bottom"]}
          lineCount={5}
          lineDistance={5}
          bendRadius={5}
          bendStrength={-0.5}
          interactive={true}
          parallax={true}
        />
      </div> */}

      <div className="absolute top-0 left-0 w-full h-screen">
        <FloatingLines
          enabledWaves={["top", "middle", "bottom"]}
          lineCount={8}
          lineDistance={5}
          bendRadius={5}
          bendStrength={-0.5}
          interactive={true}
          parallax={true}
        />
      </div>
      <NetPilotHero />
      <Features />
      <WhyToChooseUs/>
      <NetPilotFooter />
    </div>
  );
};

export default NetPilotContent;
