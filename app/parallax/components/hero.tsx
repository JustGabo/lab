// import Typography from "@/app/components/typography";
// import { MoveUpRight } from "lucide-react";
// import Image from "next/image";
// import React from "react";

// const Hero = () => {
//     return (
//         <div className="hero-container">
//             <div className="hero-top-container">
//                 <div className="first-hero-image-container">
//                     <div className="hero-top-img-container">
//                         <Image
//                             src={"/parallax/hero-image-3.jpg"}
//                             alt="image"
//                             fill
//                             className="image"
//                         />
//                     </div>
//                     <Typography variant="label" className="top-container-text">
//                         EMBARACE BOLD ELEGANCE WITH GAUCHERE'S DARING EDGE.
//                     </Typography>
//                 </div>
//                 <div className="hero-top-img-container">
//                     <Image
//                         src={"/parallax/hero-image-2.jpg"}
//                         alt="image"
//                         fill
//                         className="image"
//                     />
//                 </div>
//                 <div className="hero-top-img-third-container">
//                     <Image
//                         src={"/parallax/hero-image-1.jpg"}
//                         alt="image"
//                         fill
//                         className="image"
//                     />
//                 </div>
//             </div>
//             <div className="hero-bottom-container">
//                 <div className="learn-more-container">
//                 <Typography variant="small" className="learn-more">LEARN MORE</Typography>
//                 <MoveUpRight className="w-4 h-4 " />
//                 </div>
//                 <Typography className="hero-bottom-text">PARALLAX</Typography>
//             </div>
//         </div>
//     );
// };

// export default Hero;

import Image from "next/image";
import React from "react";

const Hero = () => {
    return (
        <div className="h-screen relative">
            <div
                className="w-full h-full top-0 left-0 z-30 absolute pointer-events-none"
                style={{
                    background: `
                    linear-gradient(to top, white 0%, #f0f0f0 8%, transparent 35%, transparent 100%)
                    `,
                }}
            />
            <div className="absolute z-10 bottom-0 bg-[#f0f0f0 flex justify-center left-0 w-full">
                <h1 className="absolute text-[20vw] uppercase font-black -top-10 left-1/2 -translate-x-1/2">
                    nixtio
                </h1>
                <div className="h-[90vh] w-[40vw] relative">
                    <Image
                        src={"/parallax/heroModel1.png"}
                        alt="Hero Image"
                        fill
                        className="object-cover grayscale"
                    />
                </div>
            </div>

            <div className="absolute w-full px-16 z-50 bottom-10 flex justify-between items-end ">
                <p className="text-3xl font-medium text-neutral-600 -tracking-wider leading-none">{`( Since 2015 )`}</p>
                <p className="w-[30%]  font-medium text-neutral-600">
                    Each design reflects the dialog between craftmanship and
                    feeling, exploring what it means to express oneself with
                    elegance and depth
                </p>
            </div>
        </div>
    );
};

export default Hero;
