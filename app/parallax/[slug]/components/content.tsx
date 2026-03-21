"use client";
import React, { useEffect } from "react";
import Image from "next/image";
import { ProductType } from "../../types";
import Lenis from "lenis";
// import productsData from "../../products.json";
import productsData from "../../products.json";

interface ContentProps {
    product: ProductType;
}

const Content = ({ product }: ContentProps) => {
    const filt = productsData.filter((productFiltered) =>
        productFiltered.slug !== product?.slug
    );
    const filteredProducts = filt.slice(0, 4);

    useEffect(() => {
        console.log(productsData);
        console.log("filt", filt);
        console.log("filteredProducts", filteredProducts);
    }, [filt, filteredProducts]);
    useEffect(() => {
        const lenis = new Lenis();

        function raf(time: number) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);
    }, []);

    return (
        <main className="bg-[#F6F6F6] text-black flex flex-col gap-16  relative ">
            <section className="grid grid-cols-2 relative">
                <article className="w-full  flex flex-col gap-2 items-center justify-center">
                    {product.images.map((image, index) => {
                        return (
                            <div
                                key={index}
                                className="w-full h-[135vh] relative bg-[#000]"
                            >
                                <Image
                                    src={image as string}
                                    alt={product?.title as string}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        );
                    })}
                </article>

                <article className="w-full bg-[#F6F6F6] px-5 sticky top-0 min-h-screen flex flex-col items-center justify-center self-start">
                    <div className="h-[80%] flex flex-col items-center gap-20">
                        <h2 className="text-7xl uppercase font-black">
                            {product?.title}
                        </h2>

                        <div className="grid grid-cols-3  gap-2 w-[30%] items-center">
                            <div className="w-full h-[90px] relative bg-[#000]">
                                <Image
                                    src={product?.coverImage as string}
                                    alt={product?.title as string}
                                    fill
                                    className="object-cover grayscale-100"
                                />
                            </div>

                            <div className="w-full h-[90px] relative bg-[#000]">
                                <Image
                                    src={product?.coverImage as string}
                                    alt={product?.title as string}
                                    fill
                                    className="object-cover grayscale-100"
                                />
                            </div>

                            <div className="w-full h-[90px] relative bg-[#000]">
                                <Image
                                    src={product?.coverImage as string}
                                    alt={product?.title as string}
                                    fill
                                    className="object-cover grayscale-100"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col items-center gap-5">
                            <h3 className="uppercase font-black">
                                {product?.title}
                            </h3>

                            <p className="text-sm text-center w-[85%] font-medium mx-auto">
                                {product?.description}
                            </p>
                        </div>

                        <button className="bg-[#000] text-white px-4 py-3 w-[150px]">
                            Buy Now
                        </button>
                    </div>
                </article>
            </section>
            <section className="w-full min-h-[100vh] flex flex-col gap-5">
                <h3 className="text-9xl uppercase leading-[102px] font-black">
                    More
                    <br />
                    <span className="ml-5">
                        Products
                    </span>
                </h3>
                <div className="flex gap-1">
                    {filteredProducts.map((product, index) => (
                        <div
                            key={index}
                            className={`flex flex-col gap-2 relative ${
                                index % 2 === 0 ? "w-[30%]" : "w-[20%]"
                            }`}
                        >
                            <div
                                className={`  relative w-full bg-[#000] ${
                                    index % 2 === 0 ? "h-[80vh]" : "h-[50vh]"
                                }`}
                            >
                                <Image
                                    src={product.coverImage}
                                    alt={product.title}
                                    fill
                                    className="object-cover grayscale"
                                />
                            </div>
                            <div className="flex items-center px-2 justify-between">
                                <p className="text-[13px] font-semibold text-[#222] line-clamp-1 w-[60%]">
                                    {product.title}
                                </p>
                                <p className="text-[13px] font-semibold text-[#222]">
                                    {product.price}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="w-full bg-[#1a3c34] text-[#d4b896] relative overflow-hidden py-16 px-8 md:px-10">
                {/* Top row text */}
                <div className="relative w-full h-[80vh] flex items-center">
                    <div className="flex justify-between absolute top-1/2  items-start mx-auto w-full left-0 mb-8">
                        <span className="text-sm md:text-base uppercase tracking-[0.2em] font-semibold">
                            House of
                        </span>
                        <span className="text-sm md:text-base uppercase tracking-[0.2em] font-semibold">
                            Nixtio
                        </span>
                    </div>

                    <div className="flex justify-center w-full max-w-4xl mx-auto mb-12">
                        <div className="relative w-[30%] h-[50vh] border-2 border-white/30 overflow-hidden">
                            <Image
                                src="/parallax/mainProducts/cinese.png"
                                alt="House of Nixtio"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>

                <div className="relative w-full min-h-[120px] md:min-h-[160px] flex justify-center items-end pb-8">
                    <div className="relative flex flex-col items-center justify-center gap-0">
                        <span className="text-3xl md:text-8xl  font-extrabold text-[#2d5a4a]/90 tracking-tight z-0">
                            WELCOME
                        </span>
                        <span className="flex absolute leading-16 -top-10 right-0 items-center justify-center w-9 h-9 md:w-11 md:h-11 rounded-full border border-[#d4b896]/70 text-[#d4b896] text-[10px] md:text-xs font-medium uppercase z-10 -mx-1 md:-mx-2 mb-2 md:mb-4">
                            TO
                        </span>
                        <span
                            className="text-4xl md:text-6xl absolute top-5 lg:text-8xl font-normal text-[#d4b896] z-20 -ml-2 md:-ml-4"
                            style={{ fontFamily: "var(--font-dancing-script)" }}
                        >
                            Nixtio&apos;s
                        </span>
                        <span className="text-3xl md:text-8xl leading-16  font-extrabold text-[#2d5a4a]/90 tracking-tight z-0 -ml-2 md:-ml-4">
                            HOUSE
                        </span>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Content;
