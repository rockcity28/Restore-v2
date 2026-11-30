
import { useEffect, useState } from "react";
import type { Product } from "../../app/models/products";
import ProductList from "./productList";


export default function Catalog() {
    const [products, setproducts] = useState<Product[]>([]);


     useEffect(() => {
    fetch("https://localhost:5001/api/products")
      .then(response => response.json())
      .then(data => setproducts(data))
  }, [])
  
  return (
    <>
      <ProductList products={products} />
      
    </>
  )
}
