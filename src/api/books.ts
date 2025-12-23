import axios from "@/api/axios";
import type { AIRecommendResponse, BookDetail } from "@/types";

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