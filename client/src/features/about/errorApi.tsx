import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithErrorHandling } from "../../app/api/baseapi";

export const errorApi = createApi({
    reducerPath: "errorApi",
    baseQuery: baseQueryWithErrorHandling,
    endpoints: (builder) => ({
        get400Error: builder.query<unknown, void>({
            query: () => ({url: 'buggy/bad-request'}),
        }),
        get401Error: builder.query<unknown, void>({
            query: () => ({url: 'buggy/unauthorized'}),
        }),
        get404Error: builder.query<unknown, void>({
            query: () => ({url: 'buggy/notfound'}),
        }),
        get500Error: builder.query<unknown, void>({
            query: () => ({url: 'buggy/server-error'}),
        }),
        getValidationError: builder.query<unknown, void>({
            query: () => ({url: 'buggy/validation-error'}),
        }),
    }),
});

export const {
    useLazyGet400ErrorQuery,
    useLazyGet401ErrorQuery,
    useLazyGet404ErrorQuery,
    useLazyGet500ErrorQuery,
    useLazyGetValidationErrorQuery,
} = errorApi;