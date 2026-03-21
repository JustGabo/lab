import Image from "next/image";
import React from "react";

const Pieces = () => {
    return (
        <div
            // style={{
            //     background: "linear-gradient(to right, #FBFBFB, #F7F7F8)",
            // }}
            className="flex flex-col bg-white pb-10 items-center gap-16"
        >
            <div className="h-[20vh]">
                hola
            </div>

            <div className="h-[80vh] w-full  relative flex items-center justify-center">
                <div className="w-[70%] h-full relative">
                    <Image
                        src="/chess/pieces2.png"
                        alt="chess-pieces"
                        fill
                        className="object-cover"
                    />
                </div>
            </div>
        </div>
    );
};

export default Pieces;
