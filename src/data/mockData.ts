import type {
  Book,
  Category,
  UserProfile,
  AIRecommendResponse,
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

export const mockAIResponse: AIRecommendResponse = {
  query_analysis: {
    max_price: 100000,
    search_keyword: "삶의 의미를 찾고 싶어요",
  },
  count: 10,
  results: [
    {
      isbn13: "1234567890123",
      title: "The Midnight Library",
      description:
        "The Midnight Library is a book about a library that is between life and death.",
      category_name: "Fiction",
      publisher: "The Midnight Library",
      link: "https://www.google.com",
      cover: "https://www.google.com",
      author: "Matt Haig",
      price: 100000,
      pub_date: "2024-01-01",
      recommendation_comment:
        "The Midnight Library is a book about a library that is between life and death.",
      distance: 0.1,
      tags: ["Fiction", "Philosophy", "Fantasy"],
    },
  ],
};

// ... 기존 코드 (mockAIResponse) 아래에 이어 붙이세요 ...

// 상세 페이지용 추가 데이터 (Book Details)
export const bookDetails: Record<number, BookDetail> = {
  1: {
    description:
      "Nora Seed finds herself in the Midnight Library, between life and death. Here, she's given the chance to explore all the different lives she could have lived. Each book in the library represents an alternate reality where she made different choices. This profound meditation on regret, hope, and the infinite possibilities of life challenges readers to consider what makes a life worth living.",
    tags: ["Fiction", "Philosophy", "Fantasy"], // 타입 정의에 맞게 tags 추가
    publishedYear: 2020,
    pages: 304,
    language: "Korean", // 타입 정의에 맞게 language 추가
    // BookDetail 타입에 reviews가 없다면 이 부분은 제외하거나 타입 정의를 수정해야 합니다.
    // 현재는 화면 구현을 위해 포함합니다. (타입 에러가 나면 types/index.ts를 수정하거나 any로 단언하세요)
    reviews: [
      {
        id: 1,
        author: "김민지",
        date: "2024년 12월 15일",
        rating: 5,
        content:
          "인생의 선택과 후회에 대해 깊이 생각해보게 만드는 책입니다. 주인공 노라의 여정을 따라가며 저 자신의 삶도 돌아보게 되었어요. 모든 선택이 새로운 가능성을 열어준다는 메시지가 정말 위로가 되었습니다.",
      },
      {
        id: 2,
        author: "박서준",
        date: "2024년 12월 10일",
        rating: 4,
        content:
          "철학적이면서도 읽기 쉬운 문체가 좋았습니다. 다만 중반부가 약간 반복적인 느낌이 있어서 속도감이 떨어지는 부분이 아쉬웠어요.",
      },
    ],
  } as any, // BookDetail 타입과 필드가 약간 다를 수 있어 임시로 as any 처리 (필요시 타입 수정)
};

// 커뮤니티 댓글 데이터 (Comments)
export const mockComments: Comment[] = [
  {
    id: 1,
    userId: 101,
    author: "이수현",
    avatar: "from-blue-400 to-cyan-400", // avatar 필드가 타입에 없다면 userAvatar에 매핑하거나 타입 수정 필요
    content:
      "이 책을 읽고 나서 제 인생관이 완전히 바뀌었어요. 특히 '완벽한 삶은 없다'는 메시지가 큰 울림을 주었습니다.",
    date: "3시간 전",
    likes: 12,
  },
  {
    id: 2,
    userId: 102,
    author: "정현우",
    avatar: "from-purple-400 to-pink-400",
    content:
      "Matt Haig의 작품 중 가장 좋았던 것 같아요. 감성적이면서도 철학적인 통찰이 뛰어납니다.",
    date: "1일 전",
    likes: 8,
  },
];
