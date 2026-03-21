import Image from "next/image";
import React from "react";

const MainGrid = () => {
    return (
        <div className="w-full h-screen flex flex-col px-5 bg-neutral-100 gap-5">
            <h2 className="text-7xl font-extrabold uppercase">Our Collection</h2>
            <div className="w-full h-full grid gap-5 md:grid-cols-4 grid-cols-1">
                <div className="w-full h-[75%] flex flex-col gap-2">
                <div className="relative w-full h-[50%]">
                    <Image
                        src="/daniels/spliter.png"
                        alt="car logo"
                        fill
                        className="object-cover"
                    />
                </div>
                <div className="flex uppercase font-semibold flex-col gap-0.5">
                    <p>Splitter</p>
                    <p>$100</p>
                </div>
                </div>
            </div>
        </div>
    );
};

export default MainGrid;
