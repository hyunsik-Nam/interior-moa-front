/* ===========================================
   Interior Moa — 카테고리 데이터 (대분류 → 중분류 → 소분류)
   =========================================== */

export interface SubCategory {
  label: string;
  details: string[];
}

export interface Category {
  label: string;
  emoji: string;
  gradient: string;
  subs: SubCategory[];
}

export const CATEGORIES: Category[] = [
  {
    label: "주방",
    emoji: "🍳",
    gradient: "from-orange-400 via-amber-500 to-yellow-500",
    subs: [
      {
        label: "싱크대",
        details: [
          "상판(인조대리석)",
          "상판(엔지니어드스톤)",
          "도어재질(PET)",
          "도어재질(LPM)",
          "도어재질(도장)",
          "수전/싱크볼",
        ],
      },
      {
        label: "아일랜드 식탁",
        details: [
          "상판(인조대리석)",
          "상판(엔지니어드스톤)",
          "도어재질(PET)",
          "도어재질(LPM)",
        ],
      },
      {
        label: "냉장고장",
        details: ["도어재질(PET)", "도어재질(LPM)", "도어재질(도장)"],
      },
      {
        label: "키큰장",
        details: ["도어재질(PET)", "도어재질(LPM)", "도어재질(도장)"],
      },
    ],
  },
  {
    label: "욕실",
    emoji: "🚿",
    gradient: "from-cyan-400 via-blue-500 to-indigo-500",
    subs: [
      {
        label: "공용욕실",
        details: ["양변기", "세면기", "욕조/샤워파티션", "수전/액세서리"],
      },
      {
        label: "부부욕실",
        details: ["양변기", "세면기", "욕조/샤워파티션", "수전/액세서리"],
      },
      {
        label: "하부장 세면대",
        details: ["양변기", "세면기", "수전/액세서리"],
      },
    ],
  },
  {
    label: "창호 및 가림막",
    emoji: "🪟",
    gradient: "from-sky-400 via-blue-400 to-indigo-500",
    subs: [
      {
        label: "샷시(창호)",
        details: ["이중창", "단창"],
      },
      {
        label: "커튼",
        details: ["암막 커튼", "쉬폰 커튼"],
      },
      {
        label: "블라인드",
        details: ["우드 블라인드", "콤비 블라인드"],
      },
      {
        label: "중문",
        details: ["3연동 중문", "스윙 중문"],
      },
    ],
  },
  {
    label: "바닥재",
    emoji: "🪵",
    gradient: "from-amber-600 via-orange-600 to-red-600",
    subs: [
      {
        label: "마루",
        details: ["강마루", "원목마루"],
      },
      {
        label: "타일",
        details: ["포세린 타일", "폴리싱 타일"],
      },
      {
        label: "장판(LVT)",
        details: ["2.2T 장판", "4.5T 장판"],
      },
      {
        label: "매트",
        details: ["층간소음 매트"],
      },
    ],
  },
  {
    label: "벽 및 천장",
    emoji: "🏗️",
    gradient: "from-slate-400 via-gray-500 to-zinc-600",
    subs: [
      {
        label: "도배",
        details: ["실크 벽지", "합지 벽지"],
      },
      {
        label: "필름",
        details: ["인테리어 필름"],
      },
      {
        label: "벽면보드",
        details: ["템바보드", "아트월"],
      },
      {
        label: "천장공사",
        details: ["우물천장", "평천장"],
      },
    ],
  },
  {
    label: "가구 및 수납",
    emoji: "🛋️",
    gradient: "from-emerald-400 via-green-500 to-teal-600",
    subs: [
      {
        label: "붙박이장",
        details: ["여닫이 도어", "슬라이딩 도어"],
      },
      {
        label: "드레스룸",
        details: ["시스템 선반"],
      },
      {
        label: "신발장",
        details: ["오픈형 신발장", "거울형 신발장"],
      },
      {
        label: "화장대",
        details: ["여닫이 도어", "슬라이딩 도어"],
      },
    ],
  },
  {
    label: "전기 및 조명",
    emoji: "💡",
    gradient: "from-yellow-400 via-amber-400 to-orange-500",
    subs: [
      {
        label: "메인조명",
        details: ["LED 거실등", "LED 방등"],
      },
      {
        label: "간접조명",
        details: ["다운라이트(매립등)", "T5 간접등"],
      },
      {
        label: "스위치/콘센트",
        details: ["나노 스위치", "르그랑 스위치"],
      },
      {
        label: "실링팬",
        details: [],
      },
    ],
  },
  {
    label: "문 및 목공",
    emoji: "🚪",
    gradient: "from-rose-400 via-pink-500 to-red-600",
    subs: [
      {
        label: "방문/문틀",
        details: ["ABS도어", "타공도어"],
      },
      {
        label: "몰딩",
        details: ["마이너스 몰딩"],
      },
      {
        label: "걸레받이",
        details: ["평걸레받이"],
      },
      {
        label: "가벽",
        details: ["아치형 가벽"],
      },
    ],
  },
  {
    label: "타일 및 석공사",
    emoji: "🧱",
    gradient: "from-red-400 via-rose-500 to-pink-600",
    subs: [
      {
        label: "주방타일",
        details: ["모자이크 타일", "서브웨이 타일"],
      },
      {
        label: "현관타일",
        details: ["테라조 타일"],
      },
      {
        label: "베란다타일",
        details: ["테라조 타일"],
      },
      {
        label: "파벽돌",
        details: ["외부 파벽 마감"],
      },
    ],
  },
  {
    label: "설비 및 기타",
    emoji: "🔧",
    gradient: "from-indigo-400 via-violet-500 to-purple-600",
    subs: [
      {
        label: "탄성코트",
        details: ["세라믹 탄성코트"],
      },
      {
        label: "베란다 페인트",
        details: ["수성 페인트"],
      },
      {
        label: "철거",
        details: ["전체철거", "부분철거"],
      },
      {
        label: "보일러/분배기",
        details: ["분배기 교체"],
      },
    ],
  },
];
