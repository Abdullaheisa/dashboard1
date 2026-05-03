// Common Types
export type Status = "active" | "inactive" | "pending" | "suspended" | "published" | "draft" | "scheduled";

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
}

// Company Types
export interface Company {
  id: number;
  name: string;
  branchName: string;
  country: string;
  address: string;
  email: string;
  phone: string;
  parentCompany: string | null;
  role: string;
  vehicles: number;
  bookings: number;
  revenue: number;
  rating: number;
  status: Status;
  since: string;
  image: string;
}

// Blog Types
export interface Blog {
  id: number;
  title: string;
  excerpt: string;
  content?: string;
  author: string;
  authorAvatar: string;
  category: string;
  status: Status;
  date: string;
  time: string;
  image: string;
  publishDate?: string;
  publishTime?: string;
}

// Notification Types
export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "booking" | "blog" | "system";
  timestamp: string;
  isRead: boolean;
}

// Category Types
export interface Category {
  id: number;
  name: string;
  image: string;
  vehicles: number;
  active: boolean;
}

// Rental Types
export interface Rental {
  id: string;
  bookingNumber: string;
  vehicle: string;
  customerName: string;
  country: string;
  totalPrice: string;
  profit: string;
  supplierPrice: string;
  supplierName: string;
  rentalStatus: "confirmed" | "cancelled" | "pending";
  startedAt: string;
  endedAt: string;
  duration: number;
}
