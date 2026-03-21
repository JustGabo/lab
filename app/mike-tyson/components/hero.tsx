import Image from "next/image";
import React from "react";

const Hero = () => {
    return (
        <section className="h-screen px-5 flex flex-col justify-between w-full relative">
            <div className="h-full w-full flex items-center justify-center">
                <div className="w-[35%] ml-[3%] h-[50%] relative">
                    <Image
                        src="/mike/mike-cus.jpg"
                        alt="hero-image"
                        fill
                        className="object-contain"
                    />
                </div>
            </div>
            <div className="flex items-center justify-between w-full">
                <h2 className="text-[13vw] uppercase leading-none font-black tracking-tighter">
                    Iron
                </h2>
                <p className="text-sm uppercase text-neutral-600 font-semibold w-[20%] text-center ">
                    youngest heavyweight champion in boxing history at just 20
                    years old.
                </p>
                <h2 className="text-[12vw] uppercase leading-none font-black tracking-tighter">
                    Mike
                </h2>
            </div>
        </section>
    );
};

export default Hero;
