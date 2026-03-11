import { axiosClient } from '../lib/axiosClient';
import type { CategoryData } from '../schema/category';

export interface Category extends CategoryData {
  id: string;
  created_at?: string;
  updated_at?: string;
}

export const getCategories = async (): Promise<Array<Category>> => {
  const { data } = await axiosClient.get('/categories');
  return data;
};

export const getCategoryById = async (id: string): Promise<Category> => {
  const { data } = await axiosClient.get(`/categories/${id}`);
  return data;
};

export const createCategory = async (categoryData: CategoryData): Promise<Category> => {
  const { data } = await axiosClient.post('/categories', categoryData);
  return data;
};

export const updateCategory = async ({ id, categoryData }: { id: string; categoryData: Partial<CategoryData> }): Promise<Category> => {
  const { data } = await axiosClient.put(`/categories/${id}`, categoryData);
  return data;
};

export const deleteCategory = async (id: string): Promise<void> => {
  await axiosClient.delete(`/categories/${id}`);
};
