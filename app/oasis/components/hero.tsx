import Image from "next/image";
import React from "react";

const Hero = () => {
    return (
        <div>
            <div className="absolute top-0 left-0 w-full h-[100vh] flex items-center justify-center">
                <h2 className="uppercase font-medium text-lg tracking-[0.6em]">
                    Oasis
                </h2>
            </div>
            <div className="sticky w-full flex justify-end h-screen top-0 right-0">
                <div className="w-[13vw] top-10 right-10 h-[40vh] relative">
                    <Image
                        src="/oasis/oasis-hero.png"
                        alt="oasis-hero"
                        fill
                        className="object-cover"
                    />
                </div>
            </div>
            <div className="w-full h-screen px-16 flex items-center">
                <div className="w-[60%] uppercase font-medium leading-7 text-2xl">
                    <p>
                        Oasis redefined 90s rock, becoming a global phenomenon
                        {" "}
                        <span className="font-light italic">
                            thanks to their attitude,
                        </span>{" "}
                        unforgettable lyrics and songs that are still played
                        {" "}
                        <span className="italic font-light">
                            around the world today.
                        </span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Hero;
