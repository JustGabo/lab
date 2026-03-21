import React from "react";
import Image from "next/image";

const STEPS = [
  {
    number: "01",
    title: "Material Preparation",
    description:
      "The production of a lamp starts with sourcing high-quality materials",
  },
  {
    number: "02",
    title: "Filament Installation",
    description:
      "The tungsten filament is carefully attached to the lamp's wire connectors",
  },
  {
    number: "03",
    title: "Gas Filling",
    description:
      "Inert gases like argon are injected into the lamp. This prevents the filament from oxidizing and ensures longer durability",
  },
  {
    number: "04",
    title: "Sealing and Testing",
    description:
      "The lamp is sealed tightly to preserve the internal components",
  },
  {
    number: "05",
    title: "Packaging and Distribution",
    description:
      "Once tested, the lamp is packaged for shipment. It is then distributed to retailers and customers around the world",
  },
];

const LateralLamp = () => {
  return (
    <div className="bg-black w-full flex items-center p-14">
     <div className="flex flex-col items-start gap-10  w-[50%]">
      <div className="w-full h-full text-white relative flex flex-col gap-5">
        <h3 className="text-5xl w-[85%] font-light uppercase">Overview the process of lighting</h3>
        <p className="text-sm w-[50%] font-light">Contact us for more information or if you are an investor and want to know more about our company</p>

        <button className="bg-neutral-300 text-black px-6 py-2 rounded-full w-fit">Contact Us</button>
      </div>
     <div className="relative -left-[5vw] w-full h-[60vh]">
        <Image
          src="/light/hanging-lamp.png"
          alt="Lateral Lamp"
          fill
          className="object-cover grayscale"
        />
        <div
          className="w-full h-full top-0 left-0 z-10 absolute pointer-events-none"
          style={{
            background: `
        linear-gradient(to top, transparent 0%, transparent 75%, black 100%)
      `,
          }}
        >
        </div>
      </div>
     </div>

      <div className="flex-1 min-w-0 w-[50%]  rounded-2xl p-12 md:p-16 lg:p-20">
        {/* <h2 className="text-2xl md:text-3xl font-light  text-neutral-200 mb-12 md:mb-16">
          Lamp Production Process
        </h2> */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16 gap-y-4">
          <div className="flex flex-col gap-12 md:gap-16">
            {[STEPS[0], STEPS[2], STEPS[4]].map((step) => (
              <div key={step.number}>
                <span className="text-4xl md:text-4xl text-neutral-400 block mb-2">
                  {step.number}
                </span>
                <h3 className="text-sm font-semibold text-neutral-400 uppercase tracking-wide mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-neutral-200 leading-relaxed max-w-md">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-12 md:gap-16 md:pt-20">
            {[STEPS[1], STEPS[3]].map((step) => (
              <div key={step.number}>
                <span className="text-4xl md:text-4xl text-neutral-400 block mb-2">
                  {step.number}
                </span>
                <h3 className="text-sm font-semibold text-neutral-400 uppercase tracking-wide mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-neutral-200 leading-relaxed max-w-md">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LateralLamp;
