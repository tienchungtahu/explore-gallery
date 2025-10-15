import axios from "axios";
import { Item } from "@/types";

const BASE_URL = process.env.NEXT_PUBLIC_MOCKAPI_URL!;

export async function fetchItems(
  page: number,
  search?: string,
  category?: string,
  sort?: string
) {
  const params = new URLSearchParams();

  params.append("page", page.toString());
  params.append("limit", "9");

  if (search) params.append("search", search);
  if (category) params.append("category", category);
  if (sort) params.append("sort", sort);

  const res = await fetch(
    `https://68ed94b5df2025af78008d4a.mockapi.io/items/items?${params.toString()}`
  );

  if (!res.ok) throw new Error("Failed to fetch items");
  return res.json();
}

export const fetchItemDetail = async (id: string): Promise<Item> => {
  const { data } = await axios.get(`${BASE_URL}/${id}`);
  return data;
};

