import type {
  Book,
  Category,
  UserProfile,
  AIResponse,
  BookDetail,
  Comment,
} from "../types";

export const popularBooks: Book[] = [
  {
    id: 1,
    title: "The Midnight Library",
    author: "Matt Haig",
    cover:
      "https://images.unsplash.com/photo-1763768861268-cb6b54173dbf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGFzc2ljJTIwYm9vayUyMGNvdmVyfGVufDF8fHx8MTc2NjI1NTgyM3ww&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.8,
    isPopular: true,
  },
  {
    id: 2,
    title: "Project Hail Mary",
    author: "Andy Weir",
    cover:
      "https://images.unsplash.com/photo-1554357395-dbdc356ca5da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2llbmNlJTIwZmljdGlvbiUyMGJvb2t8ZW58MXx8fHwxNzY2MzE1Mzk3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.9,
    isPopular: true,
  },
  {
    id: 3,
    title: "The Song of Achilles",
    author: "Madeline Miller",
    cover:
      "https://images.unsplash.com/photo-1695121435869-11f4791315b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaXRlcmF0dXJlJTIwYm9va3xlbnwxfHx8fDE3NjYzMTUzOTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.7,
    isPopular: true,
  },
  {
    id: 4,
    title: "Dune",
    author: "Frank Herbert",
    cover:
      "https://images.unsplash.com/photo-1598153489500-0656613e5dec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwYm9va3xlbnwxfHx8fDE3NjYyNDM0ODd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.6,
    isPopular: false,
  },
  {
    id: 5,
    title: "The Invisible Life",
    author: "V.E. Schwab",
    cover:
      "https://images.unsplash.com/photo-1534289855405-ab820a118fc1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwYm9va3xlbnwxfHx8fDE3NjYyODk5NDN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.5,
    isPopular: true,
  },
  {
    id: 6,
    title: "Atomic Habits",
    author: "James Clear",
    cover:
      "https://images.unsplash.com/photo-1758803184789-a5dd872fe82e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBib29rJTIwY292ZXJ8ZW58MXx8fHwxNzY2MzE1Mzk1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.8,
    isPopular: false,
  },
  {
    id: 7,
    title: "The Seven Husbands",
    author: "Taylor Jenkins Reid",
    cover:
      "https://images.unsplash.com/photo-1763768861268-cb6b54173dbf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGFzc2ljJTIwYm9vayUyMGNvdmVyfGVufDF8fHx8MTc2NjI1NTgyM3ww&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.4,
    isPopular: false,
  },
  {
    id: 8,
    title: "Educated",
    author: "Tara Westover",
    cover:
      "https://images.unsplash.com/photo-1695121435869-11f4791315b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaXRlcmF0dXJlJTIwYm9va3xlbnwxfHx8fDE3NjYzMTUzOTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.7,
    isPopular: true,
  },
];

export const categories: Category[] = [
  {
    id: 1,
    title: "미래를 그리는 상상력",
    description: "",
    count: 24,
    icon: "from-indigo-500 to-cyan-500",
  },
  {
    id: 2,
    title: "현실을 잊게 하는 모험",
    description: "",
    count: 18,
    icon: "from-purple-500 to-pink-500",
  },
  {
    id: 3,
    title: "진실을 찾는 지적 추적",
    description: "",
    count: 31,
    icon: "from-blue-500 to-indigo-500",
  },
  {
    id: 4,
    title: "Biography",
    description: "",
    count: 12,
    icon: "from-cyan-500 to-teal-500",
  },
  {
    id: 5,
    title: "Self-Help",
    description: "",
    count: 15,
    icon: "from-violet-500 to-purple-500",
  },
];

export const mockUserProfile: UserProfile = {
  name: "안지은",
  username: "jieun_reads",
  bio: "책을 통해 세상을 배우고, 글을 통해 생각을 나눕니다. AI와 함께하는 독서 여정을 탐험 중입니다.",
  stats: {
    reviews: 42,
    followers: 1247,
    threads: 18,
  },
  myReviews: [
    {
      id: 1,
      bookTitle: "The Midnight Library",
      bookAuthor: "Matt Haig",
      bookImage:
        "https://images.unsplash.com/photo-1763768861268-cb6b54173dbf?w=100",
      summary:
        "인생의 모든 선택이 가치 있다는 메시지가 너무나 위로가 되었습니다.",
      date: "2024년 12월 15일",
      rating: 5,
      type: "review",
    },
    {
      id: 2,
      bookTitle: "후회와 성장의 관계",
      bookAuthor: "",
      bookImage: "",
      rating: 0,
      date: "2024년 12월 5일",
      summary:
        "과거의 선택에 대한 후회가 오히려 성장의 동력이 될 수 있는지에 대한 철학적, 심리학적 고찰이 필요합니다.",
      type: "thread",
    },
  ],
};

export const mockAIResponse: AIResponse = {
  query: "삶의 의미를 찾고 싶어요",
  response:
    "당신의 질문은 철학의 가장 근본적인 물음 중 하나입니다. 여러 책에서 이에 대한 통찰을 찾을 수 있습니다...",
  sources: [
    {
      bookId: 1,
      title: "The Midnight Library",
      quote:
        "완벽한 삶이란 존재하지 않습니다. 하지만 모든 선택이 가치 있는 삶을 만듭니다.",
    },
  ],
  relatedQuestions: [
    "후회 없는 선택을 하려면 어떻게 해야 하나요?",
    "인생의 전환점에서 용기를 얻는 방법은?",
    "자아 실현과 행복의 관계는 무엇인가요?",
  ],
};
