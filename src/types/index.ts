export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  longDescription?: string;
  category: string;
  tags: string[];
  coverImage: string;
  images?: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  order: number;
  status: "published" | "draft";
  techStack?: string[];
  year?: number;
  client?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
  featured: boolean;
  createdAt: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  stripePriceIdMonthly?: string;
  stripePriceIdYearly?: string;
  features: string[];
  popular: boolean;
  cta: string;
  order: number;
}

export interface ContactLead {
  id: string;
  name: string;
  email: string;
  company?: string;
  subject: string;
  message: string;
  budget?: string;
  status: "new" | "read" | "replied" | "archived";
  createdAt: string;
}

export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  role: "user" | "admin";
  emailVerified: boolean;
  bio?: string;
  website?: string;
  location?: string;
  favoriteProjects?: string[];
  createdAt: string;
  subscription?: {
    status: "active" | "canceled" | "past_due";
    planId: string;
    currentPeriodEnd: string;
    stripeCustomerId?: string;
  };
}
