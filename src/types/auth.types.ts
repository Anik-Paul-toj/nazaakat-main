import { ObjectId } from 'mongodb';

export interface User {
  _id?: ObjectId;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
  wishlist: ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

export interface UserPublic {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
  wishlist: string[];
  createdAt: Date;
  updatedAt?: Date;
}

export interface ProfileUpdateRequest {
  firstName: string;
  lastName: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface SignupRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  user?: UserPublic;
  token?: string;
  error?: string;
}

export interface WishlistItem {
  _id: ObjectId;
  name: string;
  color: string;
  tag: string;
  mrp: number;
  discountedPrice: number;
  photos: Array<{
    public_id: string;
    url: string;
    secure_url: string;
    width?: number;
    height?: number;
    format?: string;
    resource_type?: string;
  }>;
  discountPercentage: number;
}
