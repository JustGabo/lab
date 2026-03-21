"use client";
import Image from "next/image";
import React, { useState } from "react";
import productsData from "../products.json";
import Link from "next/link";

const filters = ["All", "Long Sleve", "Mongolian", "Zip Sweater", "Neck Sweater",];

const MainGrid = () => {

    const [activeFilter, setActiveFilter] = useState("All");

    return (
        <div className="flex w-full px-10 py-16 bg-[#F6F6F6] mx-auto flex-col gap-10">
            <div className="border-y-[1.4px] border-[#999] uppercase text-[#333] text-xs px-5 font-semibold flex justify-between items-center py-2.5">
                <p>Collection</p>

                <div className="flex items-center gap-5">
                    {filters.map((filter, index) => (
                        <button key={index} className={`text-xs font-semibold uppercase px-4 py-2 ${activeFilter === filter ? "text-[#333]" : "text-[#999]"}`} onClick={() => setActiveFilter(filter)}>
                            {filter}
                        </button>
                    ))}
                </div>
            </div>

            <section className="grid lg:grid-cols-4 gap-5 ">
                {productsData.map((product, index) => (
                    <Link href={`/parallax/${product.slug}`} key={product.id}>
                    <div
                        className="w-auto h-[70vh]  flex flex-col gap-2 relative"
                        key={index}
                    >
                        <div
                            style={{
                                backgroundImage:
                                    `linear-gradient(to left, #E9E9E9, #D9D9D9)`,
                            }}
                            className="w-auto h-[100%] flex items-center justify-center relative"
                        >
                            <div className="w-full h-full relative">
                                <Image
                                    src={product.coverImage}
                                    alt={product.title}
                                    fill
                                    className="object-cover grayscale-100"
                                />
                            </div>
                        </div>
                        <div className="items-center relative text-[#111111] justify-between w-full">
                            <h3 className="text-[13px] uppercase font-semibold tracking-wide">
                                {product.title}
                            </h3>
                            <p className="text-[13px] absolute top-0 right-0  uppercase font-semibold tracking-wide">
                                ${product.price}
                                </p>
                            </div>
                        </div>
                    </Link>
                ))}
            </section>
        </div>
    );
};

export default MainGrid;

// <section className="grid grid-cols-4 h-[100vh] grid-rows-2 gap-5 text-[#111111]">
//                 {/* Panel grande izquierda (UBE) - 2 columnas x 2 filas */}
//                 <div key={0} className="col-span-2 row-span-2 w-full h-full ">
//                     <div className="w-full h-[calc(100%-30px)] relative border-2 rounded-2xl">
//                         <Image
//                             src="/nixtio/Noel-Gallagher-Les-Paul.png"
//                             alt="product"
//                             fill
//                             className="object-contain"
//                         />
//                     </div>
//                     <div className="mt-2 flex w-full justify-between items-center ">
//                         <p className="text-sm font-semibold">UBE</p>
//                         <p className="text-sm font-semibold">$200</p>
//                     </div>
//                 </div>

//                 {/* Panel pequeño arriba derecha (Mush) - 1 columna x 1 fila */}
//                 <div key={1} className="col-span-1 row-span-1 w-full h-full">
//                     <div className="w-full h-[calc(100%-30px)] relative border-2 rounded-2xl">
//                         <Image
//                             src="/nixtio/Noel-Gallagher-Les-Paul.png"
//                             alt="product"
//                             fill
//                             className="object-contain"
//                         />
//                     </div>
//                     <div className="mt-2 flex w-full justify-between items-center ">
//                         <p className="text-sm font-semibold">Mush</p>
//                         <p className="text-sm font-semibold">$200</p>
//                     </div>
//                 </div>

//                 {/* Panel pequeño arriba derecha (Bristol) - 1 columna x 1 fila */}
//                 <div key={2} className="col-span-1 row-span-1 w-full h-full">
//                     <div className="w-full h-[calc(100%-30px)] relative border-2 rounded-2xl">
//                         <Image
//                             src="/nixtio/Noel-Gallagher-Les-Paul.png"
//                             alt="product"
//                             fill
//                             className="object-contain"
//                         />
//                     </div>
//                     <div className="mt-2 flex w-full justify-between items-center ">
//                         <p className="text-sm font-semibold">Bristol</p>
//                         <p className="text-sm font-semibold">$200</p>
//                     </div>
//                 </div>

//                 {/* Panel grande abajo derecha (Koishi) - 2 columnas x 1 fila */}
//                 <div key={3} className="col-span-2 row-span-1  w-full h-full">
//                     <div className="w-full h-[calc(100%-30px)] relative border-2 rounded-2xl">
//                         <Image
//                             src="/nixtio/Noel-Gallagher-Les-Paul.png"
//                             alt="product"
//                             fill
//                             className="object-contain"
//                         />
//                     </div>
//                     <div className="mt-2 flex w-full justify-between items-center ">
//                         <p className="text-sm font-semibold">Koishi</p>
//                         <p className="text-sm font-semibold">$200</p>
//                     </div>
//                 </div>
//             </section>

//             <section className="grid grid-cols-4 h-[60vh] gap-5 text-[#111111]">
//                 {/* Panel grande izquierda (UBE) - 2 columnas x 2 filas */}
//                 <div key={0} className="col-span-2 w-full h-full ">
//                     <div className="w-full h-[calc(100%-30px)] relative border-2 rounded-2xl">
//                         <Image
//                             src="/nixtio/Noel-Gallagher-Les-Paul.png"
//                             alt="product"
//                             fill
//                             className="object-contain"
//                         />
//                     </div>
//                     <div className="mt-2 flex w-full justify-between items-center ">
//                         <p className="text-sm font-semibold">UBE</p>
//                         <p className="text-sm font-semibold">$200</p>
//                     </div>
//                 </div>

//                 {/* Panel pequeño arriba derecha (Mush) - 1 columna x 1 fila */}
//                 <div key={1} className="col-span-1 w-full h-full">
//                     <div className="w-full h-[calc(100%-30px)] relative border-2 rounded-2xl">
//                         <Image
//                             src="/nixtio/Noel-Gallagher-Les-Paul.png"
//                             alt="product"
//                             fill
//                             className="object-contain"
//                         />
//                     </div>
//                     <div className="mt-2 flex w-full justify-between items-center ">
//                         <p className="text-sm font-semibold">Mush</p>
//                         <p className="text-sm font-semibold">$200</p>
//                     </div>
//                 </div>

//                 {/* Panel pequeño arriba derecha (Bristol) - 1 columna x 1 fila */}
//                 <div key={2} className="col-span-1 w-full h-full">
//                     <div className="w-full h-[calc(100%-30px)] relative border-2 rounded-2xl">
//                         <Image
//                             src="/nixtio/Noel-Gallagher-Les-Paul.png"
//                             alt="product"
//                             fill
//                             className="object-contain"
//                         />
//                     </div>
//                     <div className="mt-2 flex w-full justify-between items-center ">
//                         <p className="text-sm font-semibold">Bristol</p>
//                         <p className="text-sm font-semibold">$200</p>
//                     </div>
//                 </div>
//             </section>

//             <section className="grid grid-cols-3 h-[140vh] gap-5 text-[#111111]">
//                 {/* Panel grande izquierda (UBE) - 2 columnas x 2 filas */}
//                 <article className="flex flex-col gap-5">
//                 <div key={0} className="w-full h-[40%] relative border-2 rounded-2xl">
//                     <div className="w-full h-[100%] relative ">
//                         <Image
//                             src="/nixtio/Noel-Gallagher-Les-Paul.png"
//                             alt="product"
//                             fill
//                             className="object-contain"
//                         />
//                     </div>
//                     <div className="mt-2 flex absolute bottom-5 w-full px-5 justify-between items-center ">
//                         <p className="text-sm font-semibold">UBE</p>
//                         <p className="text-sm font-semibold">$200</p>
//                     </div>
//                 </div>

//                 {/* Panel pequeño arriba derecha (Mush) - 1 columna x 1 fila */}
//                 <div key={1} className=" w-full h-[60%] relative border-2 rounded-2xl">
//                     <div className="w-full h-[100%] relative ">
//                         <Image
//                             src="/nixtio/Noel-Gallagher-Les-Paul.png"
//                             alt="product"
//                             fill
//                             className="object-contain"
//                         />
//                     </div>
//                     <div className="mt-2 flex absolute bottom-5 w-full px-5 justify-between items-center ">
//                         <p className="text-sm font-semibold">Mush</p>
//                         <p className="text-sm font-semibold">$200</p>
//                     </div>
//                 </div>
//                 </article>

//                 {/* Panel pequeño arriba derecha (Bristol) - 1 columna x 1 fila */}
//                <article className="flex flex-col gap-5">
//                <div key={2} className="w-full h-[60%] relative border-2 rounded-2xl">
//                     <div className="w-full h-[100%] relative ">
//                         <Image
//                             src="/nixtio/Noel-Gallagher-Les-Paul.png"
//                             alt="product"
//                             fill
//                             className="object-contain"
//                         />
//                     </div>
//                     <div className="mt-2 flex absolute bottom-5 w-full px-5 justify-between items-center ">
//                         <p className="text-sm font-semibold">Bristol</p>
//                         <p className="text-sm font-semibold">$200</p>
//                     </div>
//                 </div>

//                 <div key={3} className="w-full h-[40%] relative border-2 rounded-2xl">
//                     <div className="w-full h-[100%] relative ">
//                         <Image
//                             src="/nixtio/Noel-Gallagher-Les-Paul.png"
//                             alt="product"
//                             fill
//                             className="object-contain"
//                         />
//                     </div>
//                     <div className="mt-2 flex absolute bottom-5 w-full px-5 justify-between items-center ">
//                         <p className="text-sm font-semibold">UBE</p>
//                         <p className="text-sm font-semibold">$200</p>
//                     </div>
//                 </div>
//                </article>

//                 {/* Panel pequeño arriba derecha (Mush) - 1 columna x 1 fila */}
//                 <article className="flex flex-col gap-5">
//                 <div key={4} className="w-full h-[40%] relative border-2 rounded-2xl">
//                     <div className="w-full h-[100%] relative ">
//                         <Image
//                             src="/nixtio/Noel-Gallagher-Les-Paul.png"
//                             alt="product"
//                             fill
//                             className="object-contain"
//                         />
//                     </div>
//                     <div className="mt-2 flex absolute bottom-5 w-full px-5 justify-between items-center ">
//                         <p className="text-sm font-semibold">Mush</p>
//                         <p className="text-sm font-semibold">$200</p>
//                     </div>
//                 </div>

//                 {/* Panel pequeño arriba derecha (Bristol) - 1 columna x 1 fila */}
//                 <div key={5} className="w-full h-[60%] relative border-2 rounded-2xl">
//                     <div className="w-full h-[100%] relative ">
//                         <Image
//                             src="/nixtio/Noel-Gallagher-Les-Paul.png"
//                             alt="product"
//                             fill
//                             className="object-contain"
//                         />
//                     </div>
//                     <div className="mt-2 flex absolute bottom-5 w-full px-5 justify-between items-center ">
//                         <p className="text-sm font-semibold">Bristol</p>
//                         <p className="text-sm font-semibold">$200</p>
//                     </div>
//                 </div>
//                 </article>
//             </section>
