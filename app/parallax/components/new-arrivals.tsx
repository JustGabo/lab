import Image from "next/image";
import Link from "next/link";
import React from "react";
import newArrivalsData from "../newArrivals.json";
import { ProductType } from "../types";

const newArrivals = newArrivalsData as ProductType[];

const NewArrivals = () => {
  return (
    <div className="w-full flex flex-col pb-20 gap-10 relative px-7">
      <div className="flex items-center uppercase justify-between text-[#111111] w-full">
        <h2 className="text-4xl font-bold text-[4vw] w-full ">New Arrivals</h2>
        <div className="w-[50%] flex flex-col">
          <span className="font-bold">---</span>
          <p className="w-full text-xs font-semibold">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime
            animi perferendis nisi, alias sint iste.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-5">
        {newArrivals.map((product) => (
          <Link href={`/parallax/${product.slug}`} key={product.id}>
          <div
            className="w-auto h-[70vh]  flex flex-col gap-2 relative"
          >
            <div
              style={{
                backgroundImage: `linear-gradient(to left, #E9E9E9, #D9D9D9)`,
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
                {product.price}
              </p>
            </div>
          </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default NewArrivals;
