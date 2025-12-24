// 전국 주요 도서관 Mock 데이터
// 실제 도서관 API 연동 전까지 사용

export interface MockLibrary {
  id: number;
  name: string;
  lat: number;
  lng: number;
  address: string;
  region: string;
}

export const mockLibraries: MockLibrary[] = [
  // 서울
  { id: 1, name: "국립중앙도서관", lat: 37.4953, lng: 127.0047, address: "서울특별시 서초구 반포대로 201", region: "서울" },
  { id: 2, name: "정독도서관", lat: 37.5825, lng: 126.9855, address: "서울특별시 종로구 북촌로5길 48", region: "서울" },
  { id: 3, name: "남산도서관", lat: 37.5512, lng: 126.9882, address: "서울특별시 용산구 소월로 109", region: "서울" },
  { id: 4, name: "강남도서관", lat: 37.5172, lng: 127.0473, address: "서울특별시 강남구 선릉로 668", region: "서울" },
  { id: 5, name: "송파도서관", lat: 37.5048, lng: 127.1155, address: "서울특별시 송파구 송파대로 201", region: "서울" },
  { id: 6, name: "서대문도서관", lat: 37.5791, lng: 126.9368, address: "서울특별시 서대문구 연희로36길 23", region: "서울" },
  { id: 7, name: "마포중앙도서관", lat: 37.5536, lng: 126.9234, address: "서울특별시 마포구 백범로 114", region: "서울" },
  { id: 8, name: "용산도서관", lat: 37.5298, lng: 126.9644, address: "서울특별시 용산구 원효로97길 90", region: "서울" },
  { id: 9, name: "영등포도서관", lat: 37.5175, lng: 126.9024, address: "서울특별시 영등포구 당산로 229", region: "서울" },
  { id: 10, name: "노원중앙도서관", lat: 37.6543, lng: 127.0565, address: "서울특별시 노원구 동일로 179길 33", region: "서울" },

  // 경기
  { id: 11, name: "경기도립중앙도서관", lat: 37.2897, lng: 127.0086, address: "경기도 수원시 팔달구 중부대로 154", region: "경기" },
  { id: 12, name: "성남시립중앙도서관", lat: 37.4449, lng: 127.1477, address: "경기도 성남시 분당구 성남대로 54번길 20", region: "경기" },
  { id: 13, name: "고양시립중앙도서관", lat: 37.6584, lng: 126.8320, address: "경기도 고양시 덕양구 화중로 66", region: "경기" },
  { id: 14, name: "용인중앙도서관", lat: 37.2410, lng: 127.1775, address: "경기도 용인시 처인구 중부대로 1199", region: "경기" },
  { id: 15, name: "부천시립중앙도서관", lat: 37.4893, lng: 126.7831, address: "경기도 부천시 원미구 부일로 227", region: "경기" },
  { id: 16, name: "안양시립중앙도서관", lat: 37.3943, lng: 126.9568, address: "경기도 안양시 만안구 만안로 247", region: "경기" },

  // 인천
  { id: 17, name: "인천광역시립중앙도서관", lat: 37.4563, lng: 126.7052, address: "인천광역시 남동구 정각로 9", region: "인천" },
  { id: 18, name: "연수도서관", lat: 37.4104, lng: 126.6783, address: "인천광역시 연수구 함박뫼로 152", region: "인천" },
  { id: 19, name: "부평도서관", lat: 37.5074, lng: 126.7218, address: "인천광역시 부평구 경원대로 1168", region: "인천" },

  // 부산
  { id: 20, name: "부산광역시립중앙도서관", lat: 35.1547, lng: 129.0606, address: "부산광역시 서구 구덕로 307", region: "부산" },
  { id: 21, name: "해운대도서관", lat: 35.1631, lng: 129.1635, address: "부산광역시 해운대구 양운로 91", region: "부산" },
  { id: 22, name: "남구도서관", lat: 35.1364, lng: 129.0849, address: "부산광역시 남구 못골로 29", region: "부산" },
  { id: 23, name: "사상도서관", lat: 35.1523, lng: 128.9812, address: "부산광역시 사상구 학감대로 276", region: "부산" },

  // 대구
  { id: 24, name: "대구광역시립중앙도서관", lat: 35.8714, lng: 128.6014, address: "대구광역시 중구 2·28로 150", region: "대구" },
  { id: 25, name: "수성도서관", lat: 35.8584, lng: 128.6305, address: "대구광역시 수성구 달구벌대로 2471", region: "대구" },
  { id: 26, name: "두류도서관", lat: 35.8563, lng: 128.5568, address: "대구광역시 달서구 공원순환로 117", region: "대구" },

  // 광주
  { id: 27, name: "광주광역시립중앙도서관", lat: 35.1595, lng: 126.8526, address: "광주광역시 동구 장동로 23-16", region: "광주" },
  { id: 28, name: "무등도서관", lat: 35.1465, lng: 126.9167, address: "광주광역시 북구 서하로 50", region: "광주" },
  { id: 29, name: "산수도서관", lat: 35.1703, lng: 126.9312, address: "광주광역시 동구 지원로 33", region: "광주" },

  // 대전
  { id: 30, name: "대전광역시립중앙도서관", lat: 36.3504, lng: 127.3845, address: "대전광역시 서구 둔산서로 50", region: "대전" },
  { id: 31, name: "한밭도서관", lat: 36.3685, lng: 127.3881, address: "대전광역시 유성구 대학로 480", region: "대전" },
  { id: 32, name: "유성도서관", lat: 36.3622, lng: 127.3560, address: "대전광역시 유성구 온천북로 51", region: "대전" },

  // 울산
  { id: 33, name: "울산광역시립중앙도서관", lat: 35.5384, lng: 129.3114, address: "울산광역시 남구 중앙로 201", region: "울산" },
  { id: 34, name: "북구도서관", lat: 35.5823, lng: 129.3612, address: "울산광역시 북구 산업로 1015", region: "울산" },

  // 세종
  { id: 35, name: "세종시립도서관", lat: 36.4800, lng: 127.2890, address: "세종특별자치시 한누리대로 2130", region: "세종" },
  { id: 36, name: "세종시립고운도서관", lat: 36.5102, lng: 127.2567, address: "세종특별자치시 고운로 116", region: "세종" },

  // 강원
  { id: 37, name: "강원도립중앙도서관", lat: 37.8813, lng: 127.7298, address: "강원특별자치도 춘천시 영서로 2151", region: "강원" },
  { id: 38, name: "원주시립중앙도서관", lat: 37.3422, lng: 127.9196, address: "강원특별자치도 원주시 시청로 1", region: "강원" },

  // 충북
  { id: 39, name: "충북도립청주도서관", lat: 36.6424, lng: 127.4890, address: "충청북도 청주시 상당구 대성로 150", region: "충북" },
  { id: 40, name: "청주시립도서관", lat: 36.6357, lng: 127.4914, address: "충청북도 청주시 상당구 상당로 82", region: "충북" },

  // 충남
  { id: 41, name: "충남도립도서관", lat: 36.7732, lng: 126.9322, address: "충청남도 홍성군 홍북읍 충남대로 21", region: "충남" },
  { id: 42, name: "천안시립중앙도서관", lat: 36.8151, lng: 127.1139, address: "충청남도 천안시 동남구 중앙로 113", region: "충남" },

  // 전북
  { id: 43, name: "전북도립도서관", lat: 35.8242, lng: 127.1480, address: "전북특별자치도 전주시 완산구 서원로 77", region: "전북" },
  { id: 44, name: "전주시립도서관", lat: 35.8175, lng: 127.1298, address: "전북특별자치도 전주시 완산구 홍산로 276", region: "전북" },

  // 전남
  { id: 45, name: "전남도립도서관", lat: 34.8118, lng: 126.4631, address: "전라남도 무안군 삼향읍 남악리", region: "전남" },
  { id: 46, name: "순천시립도서관", lat: 34.9506, lng: 127.4875, address: "전라남도 순천시 장천동 190-17", region: "전남" },

  // 경북
  { id: 47, name: "경북도립포항도서관", lat: 36.0190, lng: 129.3435, address: "경상북도 포항시 북구 대잠동길 27", region: "경북" },
  { id: 48, name: "경주시립도서관", lat: 35.8562, lng: 129.2247, address: "경상북도 경주시 원화로 260", region: "경북" },

  // 경남
  { id: 49, name: "경남도립도서관", lat: 35.2378, lng: 128.6923, address: "경상남도 창원시 의창구 도서관길 31", region: "경남" },
  { id: 50, name: "창원시립중앙도서관", lat: 35.2281, lng: 128.6819, address: "경상남도 창원시 의창구 중앙대로 166", region: "경남" },
  { id: 51, name: "김해시립중앙도서관", lat: 35.2340, lng: 128.8894, address: "경상남도 김해시 김해대로 2232", region: "경남" },

  // 제주
  { id: 52, name: "제주도립도서관", lat: 33.4996, lng: 126.5312, address: "제주특별자치도 제주시 삼무로 43", region: "제주" },
  { id: 53, name: "서귀포시립도서관", lat: 33.2531, lng: 126.5595, address: "제주특별자치도 서귀포시 중앙로 79", region: "제주" },
];

