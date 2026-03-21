import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const MainText = () => {

    const [sofaHover, setSofaHover] = useState(false);

    return (
        <div className="w-full bg-[#E6C7A8]">
            {/* Top Section: Main Image and Cards */}
            <div className="w-full  mx-auto px-8 md:px-12 lg:px-12 pt-16 ">
                <div className="flex max-h-screen gap-6 md:gap-5">
                    {/* Left: Large Interior Image */}
                    <div className="w-[70%] h-[80vh] relative rounded-2xl overflow-hidden">



                    <div className="w-full h-full flex justify-end absolute z-40 top-0 left-0">
                        <div
                            className={`h-[95px] overflow-hidden relative right-[43.3%] top-[37%] transition-all duration-300  w-[3px] bg-transparent`}
                        >
                            <div
                                className={`h-[115px] absolute  transition-all duration-300 w-[1px] bg-white ${
                                    sofaHover
                                        ? "bottom-0 delay-[180ms]"
                                        : "-bottom-[115px] "
                                } `}
                            />
                        </div>
                        {/* <div
                            className={`h-[105px] overflow-hidden relative transition-all duration-300  w-[3px] bg-transparent -rotate-[70deg]`}
                        >
                            <div
                                className={`h-[115px] absolute  transition-all duration-300 w-[1px] bg-white ${
                                    sofaHover
                                        ? "bottom-0 "
                                        : "-bottom-[115px] delay-[250ms]"
                                } `}
                            />
                        </div> */}

                        <div
                            onMouseEnter={() => setSofaHover(true)}
                            onMouseLeave={() => setSofaHover(false)}
                            className="w-[12px] cursor-pointer h-[12px] group absolute right-3/7 top-[55%] rounded-full bg-white"
                        >
                            <motion.div
                                animate={{
                                    scale: [1, 1.5, 1],
                                    opacity: [0.5, 0, 0.5],
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="absolute -left-1.5 -bottom-[6px] w-6 h-6 bg-white/50 rounded-full"
                            />
                        </div>
                        <Link
                            href="/shelter/collection/bedroom"
                            className={`absolute right-[35%] top-[31%] text-white text-lg font-semibold transition-all duration-200 ${sofaHover ? "delay-[500ms] opacity-100" : "opacity-0"}`}
                        >
                            Sofa & Sectionals
                        </Link>
                    </div>



                        <Image
                            src="/shelter/realistic-modern-interior-design.jpg"
                            alt="Best Furniture"
                            fill
                            className="object-cover"
                        />
                        {/* Tag Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute bottom-4/10 left-6">
                            <span className="px-4 py-2 bg-white  rounded-lg text-sm font-semibold text-[#4E1006]">
                                Georgeus Interior
                            </span>
                        </div>
                        {/* Text Overlay */}
                        <div className="absolute bottom-8 left-6 flex flex-col">
                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-none">
                                Hostpot
                            </h1>
                            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-none">
                                Minimalist
                            </h2>
                        </div>

                        <Link href={'/shelter/immersive-shoping'} className="absolute bottom-10 underline underline-offset-2 cursor-pointer hover:text-gray-300 z-50 transition-all duration-300 right-6 text-white text-sm font-semibold">Go to Immersive shop →</Link>
                    </div>

                    {/* Right: Two Stacked Cards */}
                    <div className="w-[30%]  flex flex-col gap-6">
                        {/* Top Card: Aesthetic */}
                        <div className="flex-1 h-[50%] bg-[#B96038] rounded-2xl p-5 pr-8 flex flex-col justify-center">
                            <div className="flex flex-col gap-4">
                                <span className="px-4 py-2 bg-white/50 backdrop-blur-sm rounded-lg text-sm font-semibold text-[#4E1006] w-fit">
                                    Aesthetic
                                </span>
                                <p className="text-sm w-[80%] text-gray-200 font-medium">
                                    Aesthetic furniture where every piece tells
                                    a story of style
                                </p>
                                <h3 className="text-3xl md:text-4xl font-bold text-[#4E1006] leading-none">
                                    Into a gallery of elegance
                                </h3>
                            </div>
                        </div>

                        {/* Bottom Card: Best Furniture */}
                        <div className="flex-1 relative group rounded-2xl z-10 overflow-hidden h-[50%]">
                            <Image
                                src="/shelter/realistic-interior-design-with-furniture (6).jpg"
                                alt="Modern Interior Design"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                            <div className="absolute top-6 left-6">
                                <span className="px-4 py-2 bg-white/90 backdrop-blur-sm rounded-lg text-sm font-semibold text-[#4E1006]">
                                    Best Furniture
                                </span>
                            </div>
                            <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-3">
                                <p className="text-sm w-[80%] text-gray-200 font-medium">
                                    Indulge in the artistry of everyday living
                                </p>
                            </div>

                            <div className="absolute p-3 rounded-full  group-hover:-rotate-45 transition-all duration-300 -right-3 z-50 -bottom-3 bg-[#E6C7A8]">
                                <Link
                                    href="/shelter/collection"
                                    className="w-12 h-12 group-hover:bg-white group-hover:text-black bg-[#111111]  text-white rounded-full flex items-center justify-center hover:bg-[#2a2a2a] transition-all duration-300 self-end"
                                >
                                    <span className="text-xl">
                                        <ArrowRight />
                                    </span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Section: Statistics */}
            <div className="w-[95%] h-[55vh] flex items-center justify-center mx-auto ">
                <div className="w-[75%]  flex items-center  justify-between gap-8">
                    <div className="flex flex-col gap-2">
                        <h3 className="text-6xl font-bold text-[#4E1006] leading-none">
                            500+
                        </h3>
                        <p className="text-base text-gray-700 font-semibold">
                            Products
                        </p>
                    </div>
                    <div className="flex flex-col gap-2">
                        <h3 className="text-6xl font-bold text-[#4E1006] leading-none">
                            20+
                        </h3>
                        <p className="text-base text-gray-700 font-semibold">
                            Projects
                        </p>
                    </div>
                    <div className="flex flex-col gap-2">
                        <h3 className="text-6xl font-bold text-[#4E1006] leading-none">
                            50+
                        </h3>
                        <p className="text-base text-gray-700 font-semibold">
                            Satisfied Customers
                        </p>
                    </div>
                    <div className="flex flex-col gap-2">
                        <h3 className="text-6xl font-bold text-[#4E1006] leading-none">
                            1<span className="text-3xl align-super">st</span>
                        </h3>
                        <p className="text-base text-gray-700 font-semibold">
                            Top 1 in Paris
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MainText;

// import Image from "next/image";
// import Link from "next/link";
// import React from "react";

// const MainText = () => {
//     return (
//         <div className="min-h-screen bg-[#E6C7A8] w-full flex flex-col gap-5">
//             <div className="w-[95%] mx-auto flex py-16 flex-col gap-5">
//             <div className="flex flex-col gap-1">
//                 <h1 className="text-[8vw] text-[#4E1006]  font-extrabold leading-none">Exploring Harmony</h1>
//                 <div className="flex items-center justify-between">
//                     <h2 className="text-[8vw] font-extrabold text-[#4E1006]  w-[65%] leading-none">Detail Various</h2>
//                     <div className="flex items-center gap-1 w-[35%] justify-end">
//                         <p className="text-sm text-[#4E1006] font-medium w-[60%]">
//                             Lorem ipsum, dolor sit amet consectetur adipisicing
//                             elit. Unde neque
//                         </p>
//                         <Link
//                             href="/about"
//                             className="inline-flex text-left text-balance items-center justify-center w-[30%] px- py-3 bg-[#111111] text-white rounded-lg font-medium text-xs hover:bg-[#2a2a2a] transition-colors"
//                         >
//                             About Us →
//                         </Link>
//                     </div>
//                 </div>
//             </div>

//             <div className="w-full h-[70vh]  relative">
//                 <Image
//                     src="/shelter/realistic-interior-design-with-furniture (6).jpg"
//                     alt="modern-interior-design"
//                     fill
//                     className="object-cover rounded-2xl"
//                 />
//             </div>
//             </div>

//             <div className="w-[95%] h-[75vh] flex items-center justify-center mx-auto py-16">
//                 <div className="w-[75%]  flex items-center  justify-between gap-8">
//                     <div className="flex flex-col gap-2">
//                         <h3 className="text-6xl font-bold text-[#4E1006] leading-none">500+</h3>
//                         <p className="text-base text-gray-600 font-medium">Products</p>
//                     </div>
//                     <div className="flex flex-col gap-2">
//                         <h3 className="text-6xl font-bold text-[#4E1006] leading-none">20+</h3>
//                         <p className="text-base text-gray-600 font-medium">Projects</p>
//                     </div>
//                     <div className="flex flex-col gap-2">
//                         <h3 className="text-6xl font-bold text-[#4E1006] leading-none">50+</h3>
//                         <p className="text-base text-gray-600 font-medium">Satisfied Customers</p>
//                     </div>
//                     <div className="flex flex-col gap-2">
//                         <h3 className="text-6xl font-bold text-[#4E1006] leading-none">
//                             1<span className="text-3xl align-super">st</span>
//                         </h3>
//                         <p className="text-base text-gray-600 font-medium">Top 1 in Paris</p>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default MainText;
