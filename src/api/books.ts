import axios from "@/api/axios";
import type { AIRecommendResponse, BookDetail, Review } from "@/types";

export const fetchAIRecommendations = async (
  query: string
): Promise<AIRecommendResponse> => {
  const { data } = await axios.post<AIRecommendResponse>("/books/recommend/", {
    query: query,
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
