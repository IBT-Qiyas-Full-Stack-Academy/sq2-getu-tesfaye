
export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
  location: string;
  description?: string;
  farmerId: string;
  imageUrl?: string;
  createdAt: Date;
}