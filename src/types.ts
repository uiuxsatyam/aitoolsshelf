export interface Tool {
  id: string;
  name: string;
  tagline: string;
  description: string;
  logo: string;
  category: string;
  tags: string[];
  pricing: 'Free' | 'Freemium' | 'Paid';
  rating: number;
  isTrending?: boolean;
  isNew?: boolean;
  isFeatured?: boolean;
  url: string;
  features: string[];
  useCases: string[];
  screenshots: string[];
  thumbnail?: string;
  dateAdded?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export interface Collection {
  id: string;
  title: string;
  description: string;
  toolIds: string[];
  coverImage: string;
  toolCount: number;
  author: {
    name: string;
    avatar: string;
  };
  tags: string[];
}

export interface MarketplaceItem {
  id: string;
  title: string;
  description: string;
  price: string;
  category: 'Templates' | 'Boilerplates' | 'Courses' | 'Ebooks' | 'Assets' | 'Framer Templates' | 'Figma Templates' | 'UI Kits' | 'Fonts' | 'Illustrations' | 'Wordpress Themes' | 'Tailwind UI Kits' | 'Design Systems' | 'Icon Library' | 'Plugins';
  image: string;
  author: {
    name: string;
    avatar: string;
  };
  rating: number;
  sales: number;
  tags: string[];
  isNew?: boolean;
}

export interface Coupon {
  id: string;
  toolId: string;
  toolName: string;
  toolLogo: string;
  code: string;
  discount: string;
  description: string;
  expiryDate: string;
  isVerified: boolean;
}

export interface Article {
  id: string;
  title: string;
  subtitle: string;
  content: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  date: string;
  readTime: string;
  category: string;
  image: string;
  tags: string[];
}
