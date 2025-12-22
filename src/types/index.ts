// ThRead Type Definitions

export interface Book {
  id: number;
  title: string;
  author: string;
  rating: number;
  cover: string;
  isPopular?: boolean;
}

// [수정됨] 두 개의 BookDetail 정의를 하나로 통합했습니다.
export interface BookDetail {
  description: string;
  tags?: string[];        // mockData에 없을 수도 있으므로 optional
  publishedYear?: number; // 숫자 연도
  published?: string;     // 문자열 날짜 (화면 표시용)
  pages: number;
  language?: string;
  genre?: string;         // 추가된 필드
  reviews?: Array<{       // 추가된 필드
    id: number;
    author: string;
    date: string;
    rating: number;
    content: string;
  }>;
}

export interface Category {
  id: number;
  title: string;
  description: string;
  count: number;
  icon: string;
}

// [수정됨] 두 개의 Comment 정의를 하나로 통합했습니다.
// 서로 다른 필드명(userName vs author 등)을 모두 포함하도록 수정했습니다.
export interface Comment {
  id: number;
  userId?: number;
  
  // 작성자 이름 (혼용됨)
  userName?: string; 
  author?: string;   

  // 아바타 (혼용됨)
  userAvatar?: string;
  avatar?: string;   

  // 내용 (혼용됨)
  text?: string;
  content?: string;  

  // 날짜 (혼용됨)
  timestamp?: string;
  date?: string;     

  likes?: number;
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