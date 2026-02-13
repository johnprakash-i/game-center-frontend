import axios from "./axios";

export type Category = {
  _id: string;
  name: string;
  description: string;
  imageUrl: string;
  hourlyPrice: number;
  totalDevices: number;
  isActive: boolean;
};

export const getCategories = async (): Promise<Category[]> => {
  const res = await axios.get("/categories");
  return res.data.data;
};

export const createCategory = async (formData: FormData) => {
  const res = await axios.post("/categories", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data.data;
};

export const updateCategory = async (id: string, formData: FormData) => {
  const res = await axios.put(`/categories/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};

export const deleteCategory = async (id: string) => {
  const res = await axios.delete(`/categories/${id}`);
  return res.data;
};