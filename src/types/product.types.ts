export type Discount = {
  amount: number;
  percentage: number;
};

export type Product = {
  id: number;
  title: string;
  srcUrl: string;
  gallery?: string[];
  price: number;
  discount: Discount;
  rating: number;
  // Additional fields from admin portal
  color?: string;
  tag?: 'Pendant' | 'Bracelets' | 'Jhumkas' | 'Others';
  bestSelling?: boolean;
  description?: string;
  adminId?: string; // MongoDB _id from admin portal
};
