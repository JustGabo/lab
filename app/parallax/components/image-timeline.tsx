import Image from "next/image";
import React from "react";

const ImageTimeline = () => {
    return (
        <div className="h-[100vh] w-full relative">
            <Image
                src="/nixtio/shoping3.jpg"
                alt="image"
                fill
                className="object-cover grayscale-100"
            />
            <div className="absolute z-30 w-full h-full bg-black/70" />

            <div className="absolute z-30 py-10 w-full h-full flex flex-col items-center justify-center">
                <div className="h-[15%] flex flex-col justify-end w-full">
                    <p className="text-white text-center text-xs font-semibold uppercase">
                        2022 - Fall Collection
                    </p>
                </div>
                <div className="flex items-center justify-center w-full h-[70%] relative">
                    <div className="w-[25%] border-8 border-white relative aspect-square flex items-center justify-center">
                        <div className="w-[75%] z-50 relative border-8 border-white aspect-square">
                            <Image
                                src="/nixtio/shoping3.jpg"
                                alt="image"
                                fill
                                className="object-cover grayscale-100"
                            />
                        </div>
                        <div className="w-full h-[8px] bg-white absolute z-20 top-[49%] left-0 right-0 mx-auto" />
                    </div>

                    <div className="w-[98%] h-[1px] bg-white absolute z-20 top-1/2 left-0 right-0 mx-auto">
                        <div className="relative w-full flex justify-between h-full">
                            <p className="text-white absolute text-xs font-semibold uppercase left-5 -top-[4vh]">
                                2020 - The beginning
                            </p>

                            <p className="text-white absolute text-xs font-semibold uppercase -top-[4vh] right-5">
                                2025 - The end
                            </p>
                        </div>
                    </div>
                </div>

                <div className="w-[25%] mx-auto text-center  z-50 h-[15%]">
                    <p className="text-white text-[10px] w-full mx-auto font-semibold uppercase">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Delectus quo facilis harum. Temporibus optio soluta
                        pariatur consectetur eveniet unde illo harum doloremque
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ImageTimeline;
