import { useQuery } from '@tanstack/react-query';
import { api } from '@valai/api-client';
import type { Product } from '@valai/contracts';
export const useProducts = () => useQuery({ queryKey:['products'], queryFn: () => api<Product[]>('/products') });