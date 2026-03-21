import Image from "next/image";
import React, { useEffect } from "react";

const MainGrid = () => {
  const firstProducts = [
    {
      image: "/shelter/sofa/calvin-fabric-2.png",
      title: "Calvin Fabric & Leather Armless",
      price: "$5495",
      colors: [
        "#935F37"
      ]
    },
    {
      image: "/shelter/sofa/sebastian.png",
      title: "Sebastian 3-Piece",
      price: "$6100",
      colors: [
        "#B7B1A6"
      ]
    },
    {
      image: "/shelter/sofa/laurent-2.png",
      title: "Laurent Leather 3-Piece",
      price: "$6000",
      colors: [
        "#A68F70"
      ]
    },
    {
      image: "/shelter/sofa/leo.png",
      title: "Calvin Fabric",
      price: "$200",
      colors: [
        "#BAAD9D"
      ]
    },
  ];

  const secondProducts = [
    {
      image: "/shelter/drawers/ava.png",
      title: "Ava Dresser",
      price: "$1500",
      colors: [
        "#CB955C"
      ]
    },
    {
      image: "/shelter/drawers/kody.png",
      title: "Ceramic Lamp",
      price: "$200",
      colors: [
        "#D1B595"
      ]
    },
    {
      image: "/shelter/drawers/ellington.png",
      title: "Ellington Drawer",
      price: "$1,590",
      colors: [
        "#D0C7B9"
      ]
    },
    {
      image: "/shelter/drawers/solstice.png",
      title: "Solstice Drawer",
      price: "$1,999",
      colors: [
        "#7E502E"
      ]
    },
  ]

  const filters = ["All", "Sofa", "Day Complements", "Night Complements", "Outdoor"]

  return (
    <div className="w-full min-h-screen px-12 pb-16 pt-24 flex flex-col gap-20 items-center justify-center bg-gray-200">
      <div className="flex flex-col items-center gap-10">
        <h2 className="text-6xl text-[#4E1006] font-semibold">Our Products</h2>

        <div className="flex gap-4">
          {filters.map((filter, index) => (
            <button key={index} className="text-sm font-semibold border-[1.5px] border-gray-500 px-8 py-2.5 rounded-lg text-[#222] transition-all duration-300">{filter}</button>
          ))}
        </div>
      </div>
      <section className="flex flex-col w-full gap-20">
        <article className="grid w-full grid-cols-4 gap-5">
          {firstProducts.map((product, index) => (
            <div key={index} className="w-full flex flex-col gap-3 h-[55vh] rounded-xl relative ">
              <div className="relative w-full h-[45vh] rounded-2xl">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-cover rounded-xl"
                />
              </div>
              <div className="flex items-start justify-between w-full">
              <div className="flex flex-col gap-1 w-full">
              <p className="text-xs font-medium text-[#222] line-clamp-1 w-[60%]">{product.title}</p>
              <p className="text-xs font-medium text-[#222]">{product.price}</p>
              </div>

              <div className="flex items-center gap-1">
                {product.colors && product.colors.map((color, index)=> (
                  <div style={{
                    border: `1.3px solid ${color}`
                  }} className={` flex items-center justify-center rounded-full p-0.5`} key={index}>
                    <div style={{
                      backgroundColor: `${color}`
                    }} className={` w-[10px] rounded-full h-[10px]`}/>
                  </div>
                ))}
              </div>
              </div>
            </div>
          ))}
        </article>

        <article className="grid grid-cols-4 h-[100vh] grid-rows-2 gap-5 text-[#111111]">
          {/* Panel grande izquierda (UBE) - 2 columnas x 2 filas */}
          <div key={0} className="col-span-2 row-span-2 w-full h-full ">
            <div className="w-full h-[calc(100%-30px)] relative">
              <Image
                src="/shelter/realistic-interior-design-with-furniture (10).jpg"
                alt="product"
                fill
                className="object-cover rounded-2xl"
              />
            </div>
            <div className="mt-2 flex w-full justify-between items-center ">
              <p className="text-xs font-medium text-[#222]">UBE</p>
              <p className="text-xs font-medium text-[#222]">$200</p>
            </div>
          </div>

          {/* Panel pequeño arriba derecha (Mush) - 1 columna x 1 fila */}
          <div key={1} className="col-span-1 row-span-1 w-full h-full">
            <div className="w-full h-[calc(100%-30px)] relative">
              <Image
                src="/shelter/lightning/bingley.png"
                alt="product"
                fill
                className="object-cover rounded-2xl"
              />
            </div>
            <div className="mt-2 flex w-full justify-between items-center ">
              <p className="text-xs font-medium text-[#222]">Mush</p>
              <p className="text-xs font-medium text-[#222]">$200</p>
            </div>
          </div>

          {/* Panel pequeño arriba derecha (Bristol) - 1 columna x 1 fila */}
          <div key={2} className="col-span-1 row-span-1 w-full h-full">
            <div className="w-full h-[calc(100%-30px)] relative">
              <Image
                src="/shelter/lightning/ceramic-lamp.png"
                alt="product"
                fill
                className="object-cover rounded-2xl"
              />
            </div>
            <div className="mt-2 flex w-full justify-between items-center ">
              <p className="text-xs font-medium text-[#222]">Bristol</p>
              <p className="text-xs font-medium text-[#222]">$200</p>
            </div>
          </div>

          {/* Panel grande abajo derecha (Koishi) - 2 columnas x 1 fila */}
          <div key={3} className="col-span-2 row-span-1  w-full h-full">
            <div className="w-full h-[calc(100%-30px)] relative">
              <Image
                src="/shelter/realistic-modern-interior-design (1).jpg"
                alt="product"
                fill
                className="object-cover rounded-2xl"
              />
            </div>
            <div className="mt-2 flex w-full justify-between items-center ">
              <p className="text-xs font-medium text-[#222]">Koishi</p>
              <p className="text-xs font-medium text-[#222]">$200</p>
            </div>
          </div>
        </article>

        <article className="grid w-full grid-cols-4 gap-5">
          {secondProducts.map((product, index) => (
            <div key={index} className="w-full flex flex-col gap-3 h-[55vh] rounded-xl relative ">
              <div className="relative w-full h-[47.4vh] rounded-2xl">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-cover rounded-xl"
                />
              </div>
              <div className="flex items-start justify-between w-full">
              <div className="flex flex-col gap-1 w-full">
              <p className="text-xs font-medium text-[#222] line-clamp-1 w-[60%]">{product.title}</p>
              <p className="text-xs font-medium text-[#222]">{product.price}</p>
              </div>

              <div className="flex items-center gap-1">
                {product.colors && product.colors.map((color, index)=> (
                  <div style={{
                    border: `1.3px solid ${color}`
                  }} className={` flex items-center justify-center rounded-full p-0.5`} key={index}>
                    <div style={{
                      backgroundColor: `${color}`
                    }} className={` w-[10px] rounded-full h-[10px]`}/>
                  </div>
                ))}
              </div>
              </div>
            </div>
          ))}
        </article>

        <article className="grid grid-cols-7 h-[55vh] gap-5 text-[#111111]">
          {/* Panel grande izquierda (UBE) - 2 columnas x 2 filas */}
          <div key={0} className="col-span-3 w-full h-full ">
            <div className="w-full h-[calc(100%-30px)] relative">
              <Image
                src="/shelter/realistic-interior-design-with-furniture (5).jpg"
                alt="product"
                fill
                className="object-cover rounded-2xl"
              />
            </div>
            <div className="mt-2 flex w-full justify-between items-center ">
              <p className="text-xs font-medium text-[#222]">UBE</p>
              <p className="text-xs font-medium text-[#222]">$200</p>
            </div>
          </div>

          {/* Panel pequeño arriba derecha (Mush) - 1 columna x 1 fila */}
          <div key={1} className="col-span-2 w-full h-full">
            <div className="w-full h-[calc(100%-30px)] relative">
              <Image
                src="/shelter/tables/mid-century-table.png"
                alt="product"
                fill
                className="object-cover rounded-2xl"
              />
            </div>
            <div className="mt-2 flex w-full justify-between items-center ">
              <p className="text-xs font-medium text-[#222]">Mush</p>
              <p className="text-xs font-medium text-[#222]">$200</p>
            </div>
          </div>

          {/* Panel pequeño arriba derecha (Bristol) - 1 columna x 1 fila */}
          <div key={2} className="col-span-2 w-full h-full">
            <div className="w-full h-[calc(100%-30px)] relative">
              <Image
                src="/shelter/tables/ellington-table.png"
                alt="product"
                fill
                className="object-cover rounded-2xl"
              />
            </div>
            <div className="mt-2 flex w-full justify-between items-center ">
              <p className="text-xs font-medium text-[#222]">Bristol</p>
              <p className="text-xs font-medium text-[#222]">$200</p>
            </div>
          </div>
        </article>
      </section>
    </div>
  );
};

export default MainGrid;





// import Image from "next/image";
// import React from "react";

// const MainGrid = () => {
//   const firstProducts = [
//     {
//       image: "/shelter/sofa/calvin-fabric-2.png",
//       title: "Calvin Fabric & Leather Armless",
//       price: "$5495",
//     },
//     {
//       image: "/shelter/sofa/sebastian.png",
//       title: "Sebastian 3-Piece",
//       price: "$6100",
//     },
//     {
//       image: "/shelter/sofa/laurent-2.png",
//       title: "Laurent Leather 3-Piece",
//       price: "$6000",
//     },
//     {
//       image: "/shelter/sofa/leo.png",
//       title: "Calvin Fabric",
//       price: "$200",
//     },
//   ];

//   const secondProducts = [
//     {
//       image: "/shelter/drawers/ava.png",
//       title: "Ava Dresser",
//       price: "$1500",
//     },
//     {
//       image: "/shelter/drawers/kody.png",
//       title: "Ceramic Lamp",
//       price: "$200",
//     },
//     {
//       image: "/shelter/drawers/ellington.png",
//       title: "Interior Design with Photoframes Couch",
//       price: "$200",
//     },
//     {
//       image: "/shelter/drawers/solstice.png",
//       title: "Interior Design with Photoframes Couch",
//       price: "$200",
//     },
//   ]

//   const filters = ["All", "Sofa", "Day Complements", "Night Complements", "Outdoor"]

//   return (
//     <div className="w-full min-h-screen px-12 pb-16 pt-24 flex flex-col gap-20 items-center justify-center bg-gray-200">
//       <div className="flex flex-col items-center gap-10">
//         <h2 className="text-6xl text-[#4E1006] font-semibold">Our Products</h2>

//         <div className="flex gap-4">
//           {filters.map((filter, index) => (
//             <button key={index} className="text-sm font-semibold border-[1.5px] border-gray-500 px-8 py-2.5 rounded-lg text-[#222] transition-all duration-300">{filter}</button>
//           ))}
//         </div>
//       </div>
//       <section className="flex flex-col w-full gap-20">
//         <article className="grid w-full grid-cols-4 gap-5">
//           {firstProducts.map((product, index) => (
//             <div key={index} className="w-full flex flex-col gap-3 h-[55vh] rounded-xl relative ">
//               <div className="relative w-full h-[45vh] rounded-2xl">
//                 <Image
//                   src={product.image}
//                   alt={product.title}
//                   fill
//                   className="object-cover rounded-xl"
//                 />
//               </div>
//               <p className="text-xs font-medium text-[#222]">{product.title}</p>
//             </div>
//           ))}
//         </article>

//         <article className="grid grid-cols-4 h-[100vh] grid-rows-2 gap-5 text-[#111111]">
//           {/* Panel grande izquierda (UBE) - 2 columnas x 2 filas */}
//           <div key={0} className="col-span-2 row-span-2 w-full h-full ">
//             <div className="w-full h-[calc(100%-30px)] relative">
//               <Image
//                 src="/shelter/realistic-interior-design-with-furniture (10).jpg"
//                 alt="product"
//                 fill
//                 className="object-cover rounded-2xl"
//               />
//             </div>
//             <div className="mt-2 flex w-full justify-between items-center ">
//               <p className="text-xs font-medium text-[#222]">UBE</p>
//               <p className="text-xs font-medium text-[#222]">$200</p>
//             </div>
//           </div>

//           {/* Panel pequeño arriba derecha (Mush) - 1 columna x 1 fila */}
//           <div key={1} className="col-span-1 row-span-1 w-full h-full">
//             <div className="w-full h-[calc(100%-30px)] relative">
//               <Image
//                 src="/shelter/lightning/bingley.png"
//                 alt="product"
//                 fill
//                 className="object-cover rounded-2xl"
//               />
//             </div>
//             <div className="mt-2 flex w-full justify-between items-center ">
//               <p className="text-xs font-medium text-[#222]">Mush</p>
//               <p className="text-xs font-medium text-[#222]">$200</p>
//             </div>
//           </div>

//           {/* Panel pequeño arriba derecha (Bristol) - 1 columna x 1 fila */}
//           <div key={2} className="col-span-1 row-span-1 w-full h-full">
//             <div className="w-full h-[calc(100%-30px)] relative">
//               <Image
//                 src="/shelter/lightning/ceramic-lamp.png"
//                 alt="product"
//                 fill
//                 className="object-cover rounded-2xl"
//               />
//             </div>
//             <div className="mt-2 flex w-full justify-between items-center ">
//               <p className="text-xs font-medium text-[#222]">Bristol</p>
//               <p className="text-xs font-medium text-[#222]">$200</p>
//             </div>
//           </div>

//           {/* Panel grande abajo derecha (Koishi) - 2 columnas x 1 fila */}
//           <div key={3} className="col-span-2 row-span-1  w-full h-full">
//             <div className="w-full h-[calc(100%-30px)] relative">
//               <Image
//                 src="/shelter/realistic-modern-interior-design (1).jpg"
//                 alt="product"
//                 fill
//                 className="object-cover rounded-2xl"
//               />
//             </div>
//             <div className="mt-2 flex w-full justify-between items-center ">
//               <p className="text-xs font-medium text-[#222]">Koishi</p>
//               <p className="text-xs font-medium text-[#222]">$200</p>
//             </div>
//           </div>
//         </article>

//         <article className="grid w-full grid-cols-4 gap-5">
//           {secondProducts.map((product, index) => (
//             <div key={index} className="w-full flex flex-col gap-3 h-[55vh] rounded-xl relative ">
//               <div className="relative w-full h-[47.4vh] rounded-2xl">
//                 <Image
//                   src={product.image}
//                   alt={product.title}
//                   fill
//                   className="object-cover rounded-xl"
//                 />
//               </div>
//               <p className="text-xs font-medium text-[#222]">{product.title}</p>
//             </div>
//           ))}
//         </article>

//         <article className="grid grid-cols-4 h-[60vh] gap-5 text-[#111111]">
//           {/* Panel grande izquierda (UBE) - 2 columnas x 2 filas */}
//           <div key={0} className="col-span-2 w-full h-full ">
//             <div className="w-full h-[calc(100%-30px)] relative border-2 rounded-2xl">
//               <Image
//                 src="/nixtio/Noel-Gallagher-Les-Paul.png"
//                 alt="product"
//                 fill
//                 className="object-contain"
//               />
//             </div>
//             <div className="mt-2 flex w-full justify-between items-center ">
//               <p className="text-sm font-semibold">UBE</p>
//               <p className="text-sm font-semibold">$200</p>
//             </div>
//           </div>

//           {/* Panel pequeño arriba derecha (Mush) - 1 columna x 1 fila */}
//           <div key={1} className="col-span-1 w-full h-full">
//             <div className="w-full h-[calc(100%-30px)] relative border-2 rounded-2xl">
//               <Image
//                 src="/nixtio/Noel-Gallagher-Les-Paul.png"
//                 alt="product"
//                 fill
//                 className="object-contain"
//               />
//             </div>
//             <div className="mt-2 flex w-full justify-between items-center ">
//               <p className="text-sm font-semibold">Mush</p>
//               <p className="text-sm font-semibold">$200</p>
//             </div>
//           </div>

//           {/* Panel pequeño arriba derecha (Bristol) - 1 columna x 1 fila */}
//           <div key={2} className="col-span-1 w-full h-full">
//             <div className="w-full h-[calc(100%-30px)] relative border-2 rounded-2xl">
//               <Image
//                 src="/nixtio/Noel-Gallagher-Les-Paul.png"
//                 alt="product"
//                 fill
//                 className="object-contain"
//               />
//             </div>
//             <div className="mt-2 flex w-full justify-between items-center ">
//               <p className="text-sm font-semibold">Bristol</p>
//               <p className="text-sm font-semibold">$200</p>
//             </div>
//           </div>
//         </article>
//       </section>
//     </div>
//   );
// };

// export default MainGrid;
