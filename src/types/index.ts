export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  shortDescription: string;
  images: string[];
  category: string;
  badge?: string;
  weight?: string;
  inStock: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
