// ThRead Type Definitions

export interface Book {
  id: number;
  title: string;
  author: string;
  rating: number;
  cover: string;
  isPopular?: boolean;
}

export interface BookDetail {
  description: string;
  tags: string[];
  publishedYear: number;
  pages: number;
  language: string;
}

export interface Category {
  id: number;
  title: string;
  description: string;
  count: number;
  icon: string;
}

export interface Comment {
  id: number;
  userId: number;
  userName: string;
  userAvatar: string;
  text: string;
  timestamp: string;
  likes: number;
}

export interface AIResponse {
  query: string;
  response: string;
  sources: Array<{
    bookId: number;
    title: string;
    quote: string;
  }>;
  relatedQuestions: string[];
}

export interface UserProfile {
  name: string;
  username: string;
  bio: string;
  stats: {
    reviews: number;
    followers: number;
    threads: number;
  };
  myReviews: Array<{
    id: number;
    bookTitle: string;
    bookAuthor?: string;
    bookImage?: string;
    summary: string;
    date: string;
    rating: number;
    type?: "review" | "thread";
  }>;
}
