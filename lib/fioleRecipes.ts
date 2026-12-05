// 피오레(FIOLE) 염색 배합 레시피.
// 출처: 사용자 제공 문서 "FIOLE_염색_레시피.docx" (2026-12-05, 바탕화면). 출처는 사용자 화면에 노출하지 않는다.
// name·before·after·formula는 문서 표기를 그대로 옮겼다. 문서에 두 번 나온 행(클리어 핑크 베이지, 올리브 애쉬)은
// 더 자세한 쪽 하나로 합쳤다(클리어 핑크 베이지의 컬러샴푸 추가는 선택 사항으로 둠).
// targets(lib/colorTargets.ts 목표 컬러 매핑)와 bleachBase/design 판단은 Claude가 붙인 것이다.
// 추천 문구는 lib/server/colorAi.ts, Q&A 항목은 lib/server/colorKnowledgeSeed.ts에서 쓴다.

export type FioleRecipe = {
  id: string;
  group: string;
  name: string;
  nameEn: string;
  before: string;
  after: string;
  /** 부위별 배합. 부위 구분이 없으면 한 줄 */
  formula: string[];
  /** 문서에 "탈색 베이스"로 적힌 레시피 */
  bleachBase?: boolean;
  targets: string[];
};

export const FIOLE_RECIPES: FioleRecipe[] = [
  // 레드·핑크·퍼플
  {
    id: "fiole-ruby-red",
    group: "레드·핑크·퍼플",
    name: "루비 레드",
    nameEn: "Ruby Red",
    before: "10Lv",
    after: "8Lv",
    formula: ["레드7 + 울트라바이올렛6 (1:10%) OX 3%"],
    targets: ["레드", "체리 레드"],
  },
  {
    id: "fiole-glossy-pink",
    group: "레드·핑크·퍼플",
    name: "글로시 핑크",
    nameEn: "Glossy Pink",
    before: "뿌리 8Lv ~ 길이 11Lv",
    after: "9Lv",
    formula: ["RV8 + V8 + 샌드베이지9 (3:1:1) OX 4.5%"],
    targets: ["핑크", "로즈 브라운"],
  },
  {
    id: "fiole-white-pink",
    group: "레드·핑크·퍼플",
    name: "화이트 핑크",
    nameEn: "White Pink",
    before: "19Lv",
    after: "17Lv",
    formula: ["클리어0 + 핑크베이지9 (1:30%) OX 1.5%"],
    targets: ["핑크 베이지"],
  },
  {
    id: "fiole-clear-pink-beige",
    group: "레드·핑크·퍼플",
    name: "클리어 핑크 베이지",
    nameEn: "Clear Pink Beige",
    before: "18Lv",
    after: "13Lv",
    formula: ["핑크베이지9 + 레드7 (1:1) OX 3%", "(선택) 쿠알루시아 컬러샴푸 핑크 소량 추가"],
    targets: ["핑크 베이지", "코랄 핑크"],
  },
  {
    id: "fiole-gloss-purple",
    group: "레드·핑크·퍼플",
    name: "글로스 퍼플",
    nameEn: "Gloss Purple",
    before: "뿌리 6Lv / 길이 8~9Lv / 모발 끝 11~12Lv",
    after: "7Lv",
    formula: ["BL 컬러 8GP + 핑크펄6 + 로얄퍼플3 + 클리어 (4:1:1:10%) OX 4.5%"],
    targets: ["바이올렛", "모브"],
  },
  // 옐로우·올리브·카키
  {
    id: "fiole-pale-yellow",
    group: "옐로우·올리브·카키",
    name: "페일 옐로우",
    nameEn: "Pale Yellow",
    before: "뿌리 17Lv / 길이 18Lv / 모발 끝 19Lv",
    after: "18Lv",
    formula: ["뿌리: 옐로우11 OX 6%", "길이: 옐로우11 + 클리어 (1:3) OX 3%"],
    targets: ["옐로우 블론드", "샴페인 골드"],
  },
  {
    id: "fiole-olive-ash",
    group: "옐로우·올리브·카키",
    name: "올리브 애쉬",
    nameEn: "Olive Ash",
    before: "5Lv",
    after: "7Lv",
    formula: ["뿌리: 7GA + YM6 (2:1) OX 4.5%", "길이: 라이트너 12NN + YM6 + 10GA (2:2:1) OX 6%"],
    targets: ["올리브 브라운", "카키 브라운"],
  },
  {
    id: "fiole-khaki-beige",
    group: "옐로우·올리브·카키",
    name: "카키 베이지",
    nameEn: "Khaki Beige",
    before: "9Lv",
    after: "9Lv",
    formula: ["뿌리~중간: BV10 + 8MT + G6 (6:3:1) OX 4.5%", "중간~모발 끝: BV10 + 8MT + G6 + 클리어 (6:3:1:10%) OX 3%"],
    bleachBase: true,
    targets: ["카키 브라운"],
  },
  // 브라운·베이지
  {
    id: "fiole-chiffon-brown",
    group: "브라운·베이지",
    name: "쉬폰 브라운",
    nameEn: "Chiffon Brown",
    before: "3Lv",
    after: "10Lv",
    formula: ["베이지14 OX 6%"],
    targets: ["밀크티 브라운", "샌드 베이지"],
  },
  {
    id: "fiole-nutty-brown",
    group: "브라운·베이지",
    name: "너티 브라운",
    nameEn: "Nutty Brown",
    before: "뿌리 4Lv / 길이 9Lv",
    after: "8Lv",
    formula: [
      "길이: 베이지8 + 8NN + 핑크펄6 (1:1:10%) OX 3%",
      "모발 끝: 베이지9 + 8NN + 라벤더14 + 핑크펄6 (1:1:10%:5%) OX 4.5%",
    ],
    targets: ["모카 브라운", "코코아 브라운"],
  },
  {
    id: "fiole-marron-olive",
    group: "브라운·베이지",
    name: "마론 올리브",
    nameEn: "Marron Olive",
    before: "10Lv",
    after: "10Lv",
    formula: ["베이지9 + MB8 (1:30%) OX 3%"],
    targets: ["올리브 브라운", "카키 브라운"],
  },
  {
    id: "fiole-warm-beige",
    group: "브라운·베이지",
    name: "웜 베이지",
    nameEn: "Warm Beige",
    before: "뿌리 16Lv / 길이 18Lv",
    after: "17Lv (낮은 명도 8Lv)",
    formula: ["낮은 명도: 베이지7 OX 3%", "길이: 베이지11 OX 4.5%"],
    targets: ["골드 베이지", "샌드 베이지"],
  },
  {
    id: "fiole-warm-milk-beige",
    group: "브라운·베이지",
    name: "웜 밀크 베이지",
    nameEn: "Warm Milk Beige",
    before: "뿌리 5Lv / 길이 16Lv / 모발 끝 16~17Lv",
    after: "12Lv",
    formula: [
      "뿌리: 베이지9 + 9NN + P8 + V8 (3:1:15%:10%) OX 3%",
      "길이: 베이지9 + 베이지11 + P8 + V8 (1:1:10%:10%) OX 3%",
    ],
    targets: ["밀크티 브라운", "샌드 베이지"],
  },
  {
    id: "fiole-airy-beige",
    group: "브라운·베이지",
    name: "에어리 베이지",
    nameEn: "Airy Beige",
    before: "하이라이트 17Lv",
    after: "15Lv",
    formula: ["10GN + V8 (1:10%) OX 3%"],
    targets: ["애쉬 베이지", "샌드 베이지"],
  },
  {
    id: "fiole-hazel-beige",
    group: "브라운·베이지",
    name: "헤이즐 베이지",
    nameEn: "Hazel Beige",
    before: "뿌리 5Lv / 길이 10Lv / 모발 끝 12Lv",
    after: "7Lv",
    formula: ["쿠알루시아 샌드베이지7 + BL 컬러 YM8 + G6 (2:1:10%) OX 4.5%"],
    targets: ["모카 브라운", "밀크티 브라운"],
  },
  // 그레이·실버
  {
    id: "fiole-dark-greige",
    group: "그레이·실버",
    name: "다크 그레이지",
    nameEn: "Dark Greige",
    before: "뿌리 5Lv / 길이 8Lv / 모발 끝 10Lv",
    after: "6Lv",
    formula: ["그레이5 + MB6 + BV6 (3:1:1) OX 3%"],
    targets: ["애쉬 브라운", "그레이지"],
  },
  {
    id: "fiole-mist-greige",
    group: "그레이·실버",
    name: "미스트 그레이지",
    nameEn: "Mist Greige",
    before: "뿌리 8Lv / 길이 10Lv",
    after: "8Lv",
    formula: ["뿌리: 실버7 + 로얄퍼플3 + BV8 (1:5%:5%) OX 3%", "길이: 실버9 + 클리어 (1:15%) OX 2.2%"],
    targets: ["그레이지", "애쉬 그레이"],
  },
  {
    id: "fiole-foggy-greige",
    group: "그레이·실버",
    name: "포기 그레이지",
    nameEn: "Foggy Greige",
    before: "5Lv",
    after: "뿌리 5Lv / 길이 18Lv",
    formula: ["뿌리: 그레이5 OX 3%", "길이: 클리어0 + 베이지8 + 8MT (1:40%:20%), 산화제는 원문에 적혀 있지 않음"],
    bleachBase: true,
    targets: ["그레이지"],
  },
  {
    id: "fiole-silver-gray",
    group: "그레이·실버",
    name: "실버 그레이",
    nameEn: "Silver Gray",
    before: "5Lv",
    after: "5Lv / 하이라이트 19Lv",
    formula: ["클리어0 + 그레이7 + 울트라바이올렛6 (1:30%:10%) OX 3%"],
    bleachBase: true,
    targets: ["그레이", "애쉬 그레이"],
  },
  {
    id: "fiole-fog-silver",
    group: "그레이·실버",
    name: "포그 실버",
    nameEn: "Fog Silver",
    before: "뿌리 19Lv / 길이 17~18Lv",
    after: "뿌리 18Lv / 길이 6Lv",
    formula: ["뿌리: 실버11 + 실버13 (1:1) OX 3%", "길이: 실버5 + 2NN (1:20%) OX 1.5%"],
    targets: ["실버", "그레이"],
  },
  {
    id: "fiole-spiky-silver",
    group: "그레이·실버",
    name: "스파이키 실버",
    nameEn: "Spiky Silver",
    before: "18.5Lv",
    after: "17Lv",
    formula: ["12MT + 그레이11 + V8 (3:1:5%) OX 1.5%"],
    targets: ["실버"],
  },
  // 블루·바이올렛
  {
    id: "fiole-navy-blue",
    group: "블루·바이올렛",
    name: "네이비 블루",
    nameEn: "Navy Blue",
    before: "17Lv",
    after: "8Lv",
    formula: ["뿌리: 네이비블루3 + 2NN (1:1) OX 1.5%", "길이: 네이비블루3 OX 3%"],
    targets: ["네이비"],
  },
  {
    id: "fiole-deep-blue",
    group: "블루·바이올렛",
    name: "딥 블루",
    nameEn: "Deep Blue",
    before: "뿌리 10Lv / 길이 16Lv",
    after: "8Lv",
    formula: [
      "뿌리: 네이비블루3 + 실버7 + 샌드베이지5 + BL 컬러 P8 (1:20%:10%:5%), 이 배합액과 클리어를 3:2 · OX 3%",
      "길이: 네이비블루3 + 실버7 + BL 컬러 P8 (1:20%:5%), 이 배합액과 클리어를 3:2 · OX 3%",
    ],
    targets: ["네이비", "블루"],
  },
  {
    id: "fiole-accent-blue",
    group: "블루·바이올렛",
    name: "액센트 블루",
    nameEn: "Accent Blue",
    before: "길이 5Lv / 모발 끝 17Lv",
    after: "12Lv",
    formula: ["아쿠아블루7 + 울트라바이올렛6 (1:15%) OX 1.5%"],
    targets: ["블루", "틸 블루"],
  },
  {
    id: "fiole-foggy-bleuge",
    group: "블루·바이올렛",
    name: "포기 블루쥬",
    nameEn: "Foggy Bleuge",
    before: "6Lv / 모발 끝 9Lv",
    after: "7Lv",
    formula: ["뿌리: 실버7 + B8 (3:1) OX 3%", "길이: 실버9 + B8 (3:1) OX 4.5%"],
    targets: ["애쉬 브라운", "애쉬 그레이"],
  },
  {
    id: "fiole-blue-violet",
    group: "블루·바이올렛",
    name: "블루 바이올렛",
    nameEn: "Blue Violet",
    before: "6Lv",
    after: "길이 5Lv / 하이라이트 3Lv",
    formula: ["전체: 네이비블루5 + 2NN (1:10%) OX 3%", "하이라이트: 딥바이올렛5 + 네이비블루5 (3:1) OX 3%"],
    bleachBase: true,
    targets: ["블루 블랙", "바이올렛"],
  },
];

export function fioleRecipeLine(r: FioleRecipe): string {
  return `${r.name}(${r.nameEn}) 시술 전 ${r.before} → 시술 후 ${r.after}${r.bleachBase ? ", 탈색 베이스" : ""}: ${r.formula.join(" / ")}`;
}

/** 추천 결과 안내 문구: 목표 컬러에 맞는 피오레 배합 예시. 피오레를 고르면 2개, 아니면 1개만 보여준다. */
export function fioleRecipeNotes(targetName: string, brandIds: string[] = []): string[] {
  const hits = FIOLE_RECIPES.filter((r) => r.targets.includes(targetName));
  return hits
    .slice(0, brandIds.includes("fiole") ? 2 : 1)
    .map((r) => `피오레 배합 예시 · ${fioleRecipeLine(r)}. 모발 상태와 시술 전 레벨에 맞춰 조정하세요.`);
}
