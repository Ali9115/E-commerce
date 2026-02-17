import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

interface PlatziProduct {
  id: number;
  title: string;
  price: number;
  description: string;
  images: string[];
  category: {
    id: number;
    name: string;
  };
}

export interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  category: string;
  categoryId: number;
  description: string;
}

const DUMMY_IMAGE = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop";

const transformProduct = (item: PlatziProduct): Product => {
  let validImage = DUMMY_IMAGE;

  for (const img of item.images) {
    let cleanUrl = img;

    if (typeof img === "string") {
      cleanUrl = img
        .replace(/^\["|"\]$/g, "")
        .trim();

      if (
        cleanUrl.startsWith("http") &&
        !cleanUrl.includes("placeimg.com") &&
        !cleanUrl.includes("placehold.co") &&
        cleanUrl.length > 20
      ) {
        validImage = cleanUrl;
        break;
      }
    }
  }

  return {
    id: item.id,
    title: item.title,
    price: item.price,
    thumbnail: validImage,
    category: item.category.name,
    categoryId: item.category.id,
    description: item.description,
  };
};

export const productsAPI = createApi({
  reducerPath: "productsApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://api.escuelajs.co/api/v1/" }),
  endpoints: (builder) => ({
    getAllProducts: builder.query<Product[], void>({
      query: () => "products?offset=0&limit=100",
      transformResponse: (response: PlatziProduct[]) =>
        response.map(transformProduct),
    }),
    getProductsByCategory: builder.query<Product[], number>({
      query: (categoryId) => `products?categoryId=${categoryId}`,
      transformResponse: (response: PlatziProduct[]) =>
        response.map(transformProduct),
    }),
  }),
});

export const { useGetAllProductsQuery, useGetProductsByCategoryQuery } = productsAPI;