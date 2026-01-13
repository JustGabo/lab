import Image from "next/image";
import React from "react";

const FirstAlbum = () => {
    return (
        <div className="px-8 py-16 flex flex-col gap-10">
            <h3 className="w-[65%] text-lg font-medium">
                Whatever People Say I Am, That’s What I’m Not (2006) was the
                fastest-selling debut album in UK history, surpassing records
                that had lasted for decades.
            </h3>
            <div className="w-full min-h-screen flex gap-2">
                <div className="w-[33vw] h-[70vh] relative">
                    <Image
                        src="/artic-monkeys/first-album.png"
                        alt="artic-monkeys-first-album"
                        fill
                        className="object-cover"
                    />
                </div>
                <div className="w-[33vw] h-[70vh] relative">
                    <Image
                        src="/artic-monkeys/am-beach.png"
                        alt="artic-monkeys-beach"
                        fill
                        className="object-cover grayscale-100"
                    />
                </div>

                <div className="w-[33vw] h-[70vh] relative">
                    <Image
                        src="/artic-monkeys/alex-excited.png"
                        alt="alex-excited"
                        fill
                        className="object-cover grayscale-100"
                    />
                </div>
            </div>
        </div>
    );
};

export default FirstAlbum;
