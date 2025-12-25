import type {
  Book,
  Category,
  UserProfile,
  AIRecommendResponse,
  BookDetail,
  Comment,
  Theme,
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

// 상세 페이지용 추가 데이터 (Book Details)
export const bookDetails: Record<number, BookDetail> = {
  1: {
    description:
      "Nora Seed finds herself in the Midnight Library, between life and death. Here, she's given the chance to explore all the different lives she could have lived. Each book in the library represents an alternate reality where she made different choices. This profound meditation on regret, hope, and the infinite possibilities of life challenges readers to consider what makes a life worth living.",
    tags: ["Fiction", "Philosophy", "Fantasy"],
    publishedYear: 2020,
    pages: 304,
    language: "Korean",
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
// export const mockComments: Comment[] = [
//   {
//     id: 1,
//     userId: 101,
//     author: "이수현",
//     avatar: "from-blue-400 to-cyan-400", // avatar 필드가 타입에 없다면 userAvatar에 매핑하거나 타입 수정 필요
//     content:
//       "이 책을 읽고 나서 제 인생관이 완전히 바뀌었어요. 특히 '완벽한 삶은 없다'는 메시지가 큰 울림을 주었습니다.",
//     date: "3시간 전",
//     likes: 12,
//   },
//   {
//     id: 2,
//     userId: 102,
//     author: "정현우",
//     avatar: "from-purple-400 to-pink-400",
//     content:
//       "Matt Haig의 작품 중 가장 좋았던 것 같아요. 감성적이면서도 철학적인 통찰이 뛰어납니다.",
//     date: "1일 전",
//     likes: 8,
//   },
// ];

export const MASTER_TAGS = {
  "장르 및 형식": [
    "소설",
    "에세이",
    "시",
    "희곡",
    "만화",
    "웹툰",
    "라이트노벨",
    "그래픽노블",
    "그림책",
    "비소설",
    "학술서",
    "수험서",
    "자기계발서",
    "실용서",
    "잡지",
    "동화",
    "전기/평전",
  ],
  "국가 및 지역": [
    "한국문학",
    "영미문학",
    "일본문학",
    "유럽문학",
    "중국문학",
    "프랑스문학",
    "독일문학",
    "러시아문학",
    "제3세계문학",
  ],
  "세부 장르": [
    "로맨스",
    "판타지",
    "SF",
    "추리",
    "스릴러",
    "미스터리",
    "공포",
    "호러",
    "무협",
    "역사소설",
    "고전",
  ],
  "인문/사회/철학": [
    "인문학",
    "철학",
    "심리학",
    "역사",
    "세계사",
    "한국사",
    "사회과학",
    "정치",
    "법률",
    "교육",
    "언어",
    "신화",
    "종교",
    "명상",
    "불교",
    "기독교",
    "천주교",
  ],
  "경제/경영/기술": [
    "경제",
    "경영",
    "비즈니스",
    "마케팅",
    "재테크",
    "주식",
    "부동산",
    "창업",
    "IT",
    "컴퓨터",
    "프로그래밍",
    "인공지능",
    "데이터분석",
    "보안",
    "메타버스",
    "반도체",
    "과학",
    "물리학",
    "생물학",
    "수학",
    "의학",
    "영어",
    "외국어",
  ],
  "라이프스타일/취미": [
    "여행",
    "요리",
    "건강",
    "운동",
    "다이어트",
    "육아",
    "인테리어",
    "반려동물",
    "취미",
    "예술",
    "미술",
    "음악",
    "영화",
    "사진",
    "패션",
    "뷰티",
    "캠핑",
    "원예",
  ],
};

// 테마 카드 데이터
export const themes: Theme[] = [
  {
    id: 1,
    title: "미래를 그리는 상상력",
    description: "SF와 판타지로 떠나는 미래 여행",
    tags: "SF",
    gradient: "from-cyan-500 to-indigo-600",
  },
  {
    id: 2,
    title: "현실을 잊게 하는 모험",
    description: "로맨스와 판타지의 환상적인 세계",
    tags: "로맨스",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    id: 3,
    title: "진실을 찾는 지적 추적",
    description: "추리와 미스터리의 긴장감",
    tags: "추리, 미스터리",
    gradient: "from-blue-500 to-indigo-500",
  },
  {
    id: 4,
    title: "인문학의 깊이",
    description: "철학과 심리학으로 탐구하는 인간",
    tags: "인문학, 철학",
    gradient: "from-cyan-500 to-teal-500",
  },
  {
    id: 5,
    title: "기술과 미래",
    description: "IT와 프로그래밍으로 만나는 미래",
    tags: "IT, 프로그래밍",
    gradient: "from-violet-500 to-purple-500",
  },
];

// 태그 검증 유틸리티 함수
export const getAllValidTags = (): string[] => {
  return Object.values(MASTER_TAGS).flat();
};

// 쉼표로 구분된 문자열을 배열로 변환
export const parseTagsString = (tagsString: string): string[] => {
  return tagsString
    .split(",")
    .map((tag) => tag.trim())
    .filter((tag) => tag);
};

// 태그 검증 (문자열 또는 배열 모두 처리)
export const validateTags = (tags: string | string[]): string[] => {
  const validTags = getAllValidTags();
  const tagsArray = typeof tags === "string" ? parseTagsString(tags) : tags;
  return tagsArray.filter((tag) => validTags.includes(tag));
};
