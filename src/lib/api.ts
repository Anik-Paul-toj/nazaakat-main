// API service for Nazaakat frontend
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 
  (process.env.NODE_ENV === 'production' 
    ? 'https://mynazaakat.vercel.app/api'  // Update this with your actual admin portal URL
    : 'http://localhost:3000/api');

export interface AdminProduct {
  _id: string;
  name: string;
  color: string;
  tag: 'Pendant' | 'Bracelets' | 'Jhumkas' | 'Others';
  bestSelling: boolean;
  mrp: number;
  discountedPrice?: number;
  price?: number; // Alternative field name for discounted price
  description: string;
  photos: Array<{
    public_id: string;
    url: string;
    secure_url: string;
    thumbnail_url: string;
    width: number;
    height: number;
    format: string;
    resource_type: string;
  }>;
  discountPercentage?: number;
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  count?: number;
  message?: string;
}

// Transform admin product to frontend product format
export const transformAdminProduct = (adminProduct: AdminProduct) => {
  // Handle flexible field names - support both discountedPrice and price fields
  const actualPrice = adminProduct.discountedPrice ?? adminProduct.price ?? adminProduct.mrp;
  
  // Calculate discount percentage if not provided
  const discountAmount = adminProduct.mrp - actualPrice;
  const calculatedDiscountPercentage = adminProduct.discountPercentage ?? 
    (discountAmount > 0 ? Math.round((discountAmount / adminProduct.mrp) * 100) : 0);

  return {
    id: parseInt(adminProduct._id.slice(-6), 16) || Math.floor(Math.random() * 10000),
    title: adminProduct.name,
    srcUrl: adminProduct.photos[0]?.secure_url || adminProduct.photos[0]?.url || '/images/Demo.jpg',
    gallery: adminProduct.photos.length > 0 
      ? adminProduct.photos.map(photo => photo.secure_url || photo.url)
      : ['/images/Demo.jpg'],
    price: adminProduct.mrp, // Original MRP
    discount: {
      amount: discountAmount,
      percentage: calculatedDiscountPercentage,
    },
    rating: 4.5, // Default rating
    color: adminProduct.color,
    tag: adminProduct.tag,
    bestSelling: adminProduct.bestSelling || false,
    description: adminProduct.description,
    adminId: adminProduct._id,
  };
};

// Product statistics interface
interface ProductStats {
  totalProducts: number;
  bestSellingCount: number;
  regularProducts: number;
  categoryBreakdown: Array<{
    _id: string;
    count: number;
    avgPrice: number;
  }>;
  priceRange: {
    minPrice: number;
    maxPrice: number;
    avgPrice: number;
  };
}

// API service class
class ApiService {
  private baseUrl: string;

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(endpoint: string, options?: RequestInit): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 'no-cache',
          'Pragma': 'no-cache',
          ...options?.headers,
        },
        ...options,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Get all products
  async getProducts(params?: {
    search?: string;
    tag?: string;
    bestSelling?: boolean;
    sort?: string;
    limit?: number;
  }): Promise<AdminProduct[]> {
    const queryParams = new URLSearchParams();
    
    if (params?.search) queryParams.append('search', params.search);
    if (params?.tag) queryParams.append('tag', params.tag);
    if (params?.bestSelling) queryParams.append('bestSelling', 'true');
    if (params?.sort) queryParams.append('sort', params.sort);
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    
    // Add cache-busting parameter
    queryParams.append('t', Date.now().toString());

    const endpoint = `/products${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    const response = await this.request<AdminProduct[]>(endpoint);
    return response.data;
  }

  // Get single product by ID
  async getProduct(id: string): Promise<AdminProduct> {
    const response = await this.request<AdminProduct>(`/products/${id}`);
    return response.data;
  }

  // Get product statistics
  async getProductStats(): Promise<ProductStats> {
    const response = await this.request<ProductStats>('/products/stats');
    return response.data;
  }

  // Health check
  async healthCheck(): Promise<{ success: boolean; message: string }> {
    const response = await this.request<{ success: boolean; message: string }>('/health');
    return response.data;
  }
}

// Export singleton instance
export const apiService = new ApiService();

// Export utility functions
export const getProducts = (params?: {
  search?: string;
  tag?: string;
  bestSelling?: boolean;
  sort?: string;
  limit?: number;
}) => {
  return apiService.getProducts(params);
};
export const getProduct = (id: string) => apiService.getProduct(id);
export const getProductStats = () => apiService.getProductStats();
export const healthCheck = () => apiService.healthCheck(); 