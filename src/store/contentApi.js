import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const contentApi = createApi({
  reducerPath: "contentApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://closet-recruiting-api.azurewebsites.net/api/",
  }),
  endpoints: (builder) => ({
    getContents: builder.query({
      query: () => "data",
    }),
  }),
});

export const { useGetContentsQuery } = contentApi;
