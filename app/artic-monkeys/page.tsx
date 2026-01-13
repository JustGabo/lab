import Image from "next/image";
import React from "react";
import FirstAlbum from "./components/first-album";
import RecordingProcess from "./components/recording-process";

const Main = () => {
    return (
        <div className="bg-[#F8F7F1] text-[#505050] min-h-screen relative">
            <div className="h-screen w-full relative">
                {/* <div className="w-full h-full flex items-end justify-center absolute z-50 top-0 left-0">
                    <h1 className="text-[10.5vw] leading-28 font-bold uppercase tracking-wider text-white">Artic Monkeys</h1>
                </div> */}
            <div className="w-full h-[100vh] relative">
                <Image
                    src="/artic-monkeys/am-hero-1.png"
                    alt="artic-monkeys-hero"
                    fill
                    className="object-cover grayscale-100"
                />
            </div>
            </div>
            <FirstAlbum />
            <RecordingProcess />
        </div>
    );
};

export default Main;
