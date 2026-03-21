import Image from "next/image";
import React from "react";

const Second = () => {
    return (
        <div className="w-full min-h-screen flex gap-5 px-16">
            <div className="w-[30vw] h-[90vh] relative">
                <Image
                    src="/oasis/oasis-three-images.png"
                    alt="oasis-second-1"
                    fill
                    className="object-cover"
                />
            </div>
            <div className="w-[30%] h-[90vh] relative">
                <Image
                    src="/oasis/oasis-three-images.png"
                    alt="oasis-second-1"
                    fill
                    className="object-cover"
                />
            </div>
            <div className="w-[30%] h-[90vh] relative">
                <Image
                    src="/oasis/oasis-three-images.png"
                    alt="oasis-second-1"
                    fill
                    className="object-cover"
                />
            </div>
        </div>
    );
};

export default Second;
