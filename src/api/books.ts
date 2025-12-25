import axios from "@/api/axios";
import type {
  AIRecommendResponse,
  BookDetail,
  Review,
  Library,
  RelatedBooksResponse,
} from "@/types";

export const fetchAIRecommendations = async (
  query: string
): Promise<AIRecommendResponse> => {
  const { data } = await axios.post<AIRecommendResponse>("/books/recommend/", {
    query: query,
  });
  return data;
};

export const fetchGeneralSearch = async (
  query: string
): Promise<BookDetail[]> => {
  const { data } = await axios.get<BookDetail[]>("/books/", {
    params: { search: query },
  });
  return data;
};

export const fetchBookDetail = async (isbn: string): Promise<BookDetail> => {
  const { data } = await axios.get<BookDetail>(`/books/${isbn}/`);
  return data;
};

export const fetchReviews = async (params: {
  book?: string;
  user?: number;
}): Promise<Review[]> => {
  const { data } = await axios.get<Review[]>("/reviews/", { params });
  return data;
};

export const createReview = async (payload: {
  book: string;
  content: string;
  rating: number;
}): Promise<Review> => {
  const { data } = await axios.post<Review>("/reviews/", payload);
  return data;
};

export const updateReview = async (
  reviewId: number,
  payload: {
    book: string;
    content: string;
    rating: number;
  }
): Promise<Review> => {
  const { data } = await axios.put<Review>(`/reviews/${reviewId}/`, payload);
  return data;
};

export const deleteReview = async (reviewId: number): Promise<void> => {
  await axios.delete(`/reviews/${reviewId}/`);
};

export interface LikeResponse {
  status: "liked" | "unliked";
  like_count: number;
}

export const toggleReviewLike = async (
  reviewId: number
): Promise<LikeResponse> => {
  const { data } = await axios.post<LikeResponse>(`/reviews/${reviewId}/like/`);
  return data;
};

export const fetchComments = async (reviewId: number): Promise<Comment[]> => {
  const { data } = await axios.get<Comment[]>("/comments/", {
    params: { review: reviewId },
  });
  return data;
};

export const createComment = async (payload: {
  review: number;
  content: string;
}): Promise<Comment> => {
  const { data } = await axios.post<Comment>("/comments/", payload);
  return data;
};

export const updateComment = async (
  commentId: number,
  payload: {
    content: string;
    review: number;
  }
): Promise<Comment> => {
  const { data } = await axios.put<Comment>(`/comments/${commentId}/`, payload);
  return data;
};

export const deleteComment = async (commentId: number): Promise<void> => {
  await axios.delete(`/comments/${commentId}/`);
};

// 현재 위치 기반 주변 도서관 조회
export const fetchNearbyLibraries = async (params: {
  lat: number;
  lng: number;
  radius?: number; // km 단위, 기본값 10km
}): Promise<Library[]> => {
  try {
    const { data } = await axios.get<Library[]>("/libraries/nearby/", {
      params,
    });
    return data;
  } catch {
    // API 미구현 시 mock 데이터 반환
    return getNearbyMockLibraries(params.lat, params.lng, params.radius ?? 10);
  }
};

// 거리 계산 (Haversine 공식)
const calculateDistance = (
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number => {
  const R = 6371; // 지구 반경 (km)
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

// 거리 포맷팅
const formatDistance = (km: number): string => {
  return km < 1 ? `${Math.round(km * 1000)}m` : `${km.toFixed(1)}km`;
};

// Mock 데이터에서 주변 도서관 검색
import { mockLibraries } from "@/data/mockLibraries";

const getNearbyMockLibraries = (
  userLat: number,
  userLng: number,
  radiusKm: number
): Library[] => {
  return mockLibraries
    .map((lib) => {
      const dist = calculateDistance(userLat, userLng, lib.lat, lib.lng);
      return { ...lib, distance: formatDistance(dist), distanceValue: dist };
    })
    .filter((lib) => lib.distanceValue <= radiusKm) // 반경 내 필터링
    .sort((a, b) => a.distanceValue - b.distanceValue)
    .slice(0, 5) // 가까운 5개
    .map(({ distanceValue, region, ...rest }) => rest); // 불필요한 필드 제거
};

export const fetchRelatedBooks = async (isbn13: string) => {
  try {
    const { data } = await axios.get<RelatedBooksResponse>("/books/related/", {
      params: { isbn13 }, // 쿼리 파라미터 전달
    });
    return data.results; // 도서 목록 배열만 반환
  } catch (error) {
    console.error("연관 도서 조회 실패:", error);
    return [];
  }
};
