import React from "react";

const Hero = () => {
    return (
        <div className="bg-[#F6F6F6]">
            <div className="w-full absolute h-screen flex items-center justify-center">
                <h1 className="text-[25vw] text-center w-full left-0 leading-none text-[#ececec] absolute z-10 font-black uppercase">
                    Nixtio
                </h1>
            </div>
            <div className="w-full  h-screen flex items-center justify-center">
                <h2 className="text-[6.5vw] tracking-tight font-extrabold z-50 text-[#111111] uppercase">
                    Our Collection
                </h2>
                <div className="w-full h-[50vh]   absolute z-50 bottom-0 ">
                    <div className="w-full h-full relative">
                        <div className="w-[25vw] absolute text-[#333] right-[23vw] top-[9vh] ">
                                <span className="text-[1vw] font-bold">---</span>
                            <p className="w-full uppercase  text-[.9vw] font-bold">
                                Each collection is a story, a journey, a vision.
                                Garments are designed to be worn, not just
                                displayed. --Supporting mordern life through
                                form, material, and balance.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
