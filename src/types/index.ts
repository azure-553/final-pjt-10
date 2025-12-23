// ThRead Type Definitions

// 1. 기본 도서 정보 (홈 화면 가로 스크롤 등)
export interface Book {
  id: number;
  title: string;
  author: string;
  rating: number;
  cover: string;
  isPopular?: boolean;
}

// 2. AI 검색 결과 도서 정보 (실제 API 응답)
export interface BookResult {
  isbn13: string;
  title: string;
  description: string;
  category_name: string;
  publisher: string;
  link: string;
  cover: string;
  author: string;
  price: number;
  pub_date: string;
  recommendation_comment: string;
  distance: number;
  tags: string[];
}

// 3. AI 검색 응답 전체 구조
export interface AIRecommendResponse {
  query_analysis: {
    max_price?: number;
    search_keyword: string;
  };
  count: number;
  results: BookResult[];
}

// 4. 도서 상세 정보 (상세 페이지용)
export interface BookDetail {
  isbn13: string;
  title: string;
  author: string;
  pub_date: string;
  description: string;
  category_name: string;
  publisher: string;
  price_standard: number;
  view_count: number;
  review_count: number;
  comment_count: number;
  link: string;
  cover: string;
  customer_review_rank: number;
  tags: string[];
}

// 5. 카테고리
export interface Category {
  id: number;
  title: string;
  description: string;
  count: number;
  icon: string;
}

// 6. 댓글 (Comment) - 필드명 통일 완료
export interface Comment {
  id: number;
  userId?: number;

  // 통일된 필드명
  author: string; // 기존 userName 제거
  avatar?: string; // 기존 userAvatar 제거
  content: string; // 기존 text 제거
  date: string; // 기존 timestamp 제거

  likes?: number;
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
