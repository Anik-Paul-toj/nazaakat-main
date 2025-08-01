// API service for Nazaakat frontend
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 
  (process.env.NODE_ENV === 'production' 
    ? 'https://mynazaakat.vercel.app/api'  // Update this with your actual admin portal URL
    : 'http://localhost:3001/api');

export interface AdminProduct {
  _id: string;
  name: string;
  color: string;
  tag: 'Pendant' | 'Bracelets' | 'Jhumkas' | 'Others';
  bestSelling: boolean;
  mrp: number;
  discountedPrice: number;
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
  discountPercentage: number;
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
  return {
    id: parseInt(adminProduct._id.slice(-6), 16) || Math.floor(Math.random() * 10000),
    title: adminProduct.name,
    srcUrl: adminProduct.photos[0]?.secure_url || adminProduct.photos[0]?.url || '/images/Demo.jpg',
    gallery: adminProduct.photos.map(photo => photo.secure_url || photo.url),
    price: adminProduct.mrp,
    discount: {
      amount: adminProduct.mrp - adminProduct.discountedPrice,
      percentage: adminProduct.discountPercentage,
    },
    rating: 4.5, // Default rating
    color: adminProduct.color,
    tag: adminProduct.tag,
    bestSelling: adminProduct.bestSelling,
    description: adminProduct.description,
    adminId: adminProduct._id,
  };
};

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

    const endpoint = `/products${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    const response = await this.request<AdminProduct[]>(endpoint);
    return response.data;
  }

  // Get single product by ID
  async getProduct(id: string): Promise<AdminProduct> {
    const response = await this.request<AdminProduct>(`/products/${id}`);
    return response.data;
  }

  // Get related products based on current product
  async getRelatedProducts(productId: string, params?: {
    tag?: string;
    color?: string;
    priceRange?: { min: number; max: number };
    limit?: number;
  }): Promise<AdminProduct[]> {
    try {
      // Try the dedicated related products endpoint first
      const response = await this.request<AdminProduct[]>(`/products/${productId}/related?limit=${params?.limit || 4}`);
      return response.data;
    } catch (error) {
      console.log('Related products endpoint not available, using fallback');
      
      // Fallback to general products endpoint with filtering
      const queryParams = new URLSearchParams();
      
      if (params?.tag) queryParams.append('tag', params.tag);
      if (params?.color) queryParams.append('color', params.color);
      if (params?.priceRange) {
        queryParams.append('minPrice', params.priceRange.min.toString());
        queryParams.append('maxPrice', params.priceRange.max.toString());
      }
      if (params?.limit) queryParams.append('limit', params.limit.toString());
      
      // Exclude current product
      queryParams.append('exclude', productId);

      const endpoint = `/products${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
      const response = await this.request<AdminProduct[]>(endpoint);
      return response.data;
    }
  }

  // Get product statistics
  async getProductStats(): Promise<{ totalProducts: number; totalRevenue: number; [key: string]: unknown }> {
    const response = await this.request<{ totalProducts: number; totalRevenue: number; [key: string]: unknown }>('/products/stats');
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
export const getProducts = () => apiService.getProducts();
export const getProduct = (id: string) => apiService.getProduct(id);
export const getRelatedProducts = (productId: string, params?: Parameters<typeof apiService.getRelatedProducts>[1]) => 
  apiService.getRelatedProducts(productId, params);
export const getProductStats = () => apiService.getProductStats();
export const healthCheck = () => apiService.healthCheck(); 