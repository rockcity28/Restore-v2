
import { createApi } from "@reduxjs/toolkit/query/react";
import type { Product } from "../../app/models/products";
import { baseQueryWithErrorHandling } from "../../app/api/baseapi";


export const catalogApi = createApi({
    reducerPath: 'catalogApi',
    baseQuery: baseQueryWithErrorHandling,
    endpoints: (builder) => ({
        fetchProducts: builder.query<Product[], void>({
            query: () => ({url: 'products'})
        }),
        fetchproductDetails: builder.query<Product, number>({
            query: (productId) => `products/${productId}`
        })
    })
});

export const{useFetchproductDetailsQuery, useFetchProductsQuery} =catalogApi;