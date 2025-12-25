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
  author: string;
  avatar?: string;
  content: string;
  date: string;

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
// [New] 댓글 인터페이스
export interface Comment {
  id: number;
  author_name: string;
  content: string;
  created_at: string;
  review: number; // 부모 리뷰 ID
}

// [Update] Review 인터페이스
export interface Review {
  id: number;
  book: string;
  author_name: string;
  content: string;
  rating: number;
  like_count: number;
  is_liked: boolean;

  comments: Comment[]; // 댓글 목록

  created_at: string;
  updated_at: string;

  // [UI 제어용 필드]
  showComments?: boolean; // 댓글 창 열림 여부
  newCommentContent?: string; // 댓글 작성 내용
  isSubmittingComment?: boolean; // 댓글 제출 중 로딩 상태
}

// 7. 도서관 정보
export interface Library {
  id: number;
  name: string;
  lat: number;
  lng: number;
  address?: string;
  distance?: string;
  distanceValue?: number; // 추가 필요
}

export interface RelatedBook {
  isbn13: string;
  title: string;
  author: string;
  publisher: string;
  price: number;
  cover: string;
  category_name: string;
  customer_review_rank: number;
  distance: number;
}

// [타입 정의] 연관 도서 API 응답
export interface RelatedBooksResponse {
  target_title: string;
  count: number;
  results: RelatedBook[];
}

// 테마 카드 타입
export interface Theme {
  id: number;
  title: string;
  description: string;
  tags: string;
  gradient?: string; // 그라데이션 클래스 (선택적)
}
