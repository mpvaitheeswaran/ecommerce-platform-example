export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
}
export type OrderStatus =
  | "PENDING"
  | "CONFIRMED"
  | "PACKED"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED";
export const EVT = {
  CART_UPDATED: "cart:updated",
  LOGIN: "auth:login",
  LOGOUT: "auth:logout",
} as const;
