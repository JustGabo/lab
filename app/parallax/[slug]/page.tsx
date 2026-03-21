"use client";
import { useParams } from "next/navigation";
import React from "react";
import newArrivalsData from "../newArrivals.json";
import productsData from "../products.json";
import Content from "./components/content";
import { ProductType } from "../types";

const ProductPage = () => {
  const allProducts = [...newArrivalsData, ...productsData];

  const params = useParams();
  const slug = params.slug;

  const product = allProducts.find((product) => product.slug === slug) as ProductType;

  return (
    <Content product={product} />
  );
};

export default ProductPage;
