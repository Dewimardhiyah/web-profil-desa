export interface BannerItem {
  id: string;
  category: string;
  title: string;
  description: string;
  date: string;
  imageUrl: string;
  fullContent?: string;
  author?: string;
  readTime?: string;
}

export interface NewsItem {
  id: string;
  category: string;
  title: string;
  description: string;
  date: string;
  imageUrl: string;
  fullContent: string;
  author: string;
  views?: number;
}

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  price: string;
  originalPrice?: string;
  imageUrl: string;
  seller: string;
  contactNumber: string;
  description: string;
  rating: number;
}

export interface StatItem {
  label: string;
  value: string;
  unit: string;
  icon: string;
  description: string;
}
