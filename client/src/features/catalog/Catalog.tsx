
import { useEffect, useState } from "react";
import type { Product } from "../../app/models/products";
import ProductList from "./productList";
import { useFetchProductsQuery } from "./catalogApi";


export default function Catalog() {
    const {data, isLoading} = useFetchProductsQuery();

    if(isLoading || !data) return <div>Loading...</div>
  
  return (
    <>
      <ProductList products={data} />
      
    </>
  )
}
