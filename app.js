const teams = [
  {
    id: "t-01",
    name: "성북 새벽FC",
    region: "서울 동북",
    day: "일",
    start: "06:00",
    timeBand: "early",
    format: "11v11",
    policy: "비선출",
    rating: 1485,
    trust: 92,
    manner: 96,
    stars: 4.8,
    noShows: 0,
    complaints: 1,
    verifiedMatches: 34,
    disputes: 0,
    record: "18승 5무 7패",
    field: "성북구민운동장",
    ageRange: "30-45",
    openings: ["CB", "DM", "GK"],
    levelNote: "기본기는 보지만 비선출 중심",
    culture: "새벽 고정 출석과 매너 중시",
    roster: 23,
    registered: 18,
    verified: 14,
    pro: 0,
    fit: 96,
  },
  {
    id: "t-02",
    name: "노원 원더러스",
    region: "서울 동북",
    day: "일",
    start: "07:30",
    timeBand: "early",
    format: "11v11",
    policy: "선출 제한",
    rating: 1580,
    trust: 88,
    manner: 91,
    stars: 4.5,
    noShows: 1,
    complaints: 3,
    verifiedMatches: 39,
    disputes: 1,
    record: "22승 4무 9패",
    field: "불암산종합운동장",
    ageRange: "28-42",
    openings: ["ST", "CM", "WB"],
    levelNote: "빠른 템포의 중상위 경쟁형",
    culture: "출석률과 전술 이해도 중시",
    roster: 27,
    registered: 21,
    verified: 16,
    pro: 1,
    fit: 91,
  },
  {
    id: "t-03",
    name: "마포 레이트킥",
    region: "서울 서북",
    day: "토",
    start: "10:00",
    end: "16:00",
    timeBand: "morning",
    format: "8v8",
    policy: "비선출",
    rating: 1395,
    trust: 84,
    manner: 93,
    stars: 4.3,
    noShows: 0,
    complaints: 2,
    verifiedMatches: 27,
    disputes: 0,
    record: "9승 8무 10패",
    field: "난지천 인조잔디",
    ageRange: "25-39",
    openings: ["GK", "WB"],
    levelNote: "입문자도 적응 가능한 8대8",
    culture: "분위기와 꾸준함 중시",
    roster: 19,
    registered: 10,
    verified: 8,
    pro: 0,
    fit: 83,
  },
  {
    id: "t-04",
    name: "수원 보더라인",
    region: "경기 남부",
    day: "일",
    start: "11:00",
    end: "16:00",
    timeBand: "morning",
    format: "11v11",
    policy: "오픈",
    rating: 1710,
    trust: 79,
    manner: 86,
    stars: 3.9,
    noShows: 2,
    complaints: 8,
    verifiedMatches: 46,
    disputes: 2,
    record: "31승 3무 8패",
    field: "수원월드 보조구장",
    ageRange: "24-38",
    openings: ["CB", "ST"],
    levelNote: "상급 경쟁형",
    culture: "대회 경험과 승부욕 강함",
    roster: 31,
    registered: 26,
    verified: 19,
    pro: 3,
    fit: 72,
  },
  {
    id: "t-05",
    name: "의정부 브릿지FC",
    region: "경기 북부",
    day: "평일",
    start: "20:00",
    timeBand: "night",
    format: "풋살",
    policy: "선출 제한",
    rating: 1535,
    trust: 81,
    manner: 88,
    stars: 4.1,
    noShows: 1,
    complaints: 4,
    verifiedMatches: 25,
    disputes: 1,
    record: "14승 6무 11패",
    field: "민락 풋살파크",
    ageRange: "27-44",
    openings: ["GK", "CM"],
    levelNote: "풋살 기반 중급",
    culture: "평일 야간 고정 참여 선호",
    roster: 15,
    registered: 11,
    verified: 9,
    pro: 1,
    fit: 78,
  },
  {
    id: "t-06",
    name: "관악 선데이즈",
    region: "서울 서남",
    day: "일",
    start: "06:30",
    timeBand: "early",
    format: "11v11",
    policy: "비선출",
    rating: 1460,
    trust: 90,
    manner: 94,
    stars: 4.7,
    noShows: 0,
    complaints: 1,
    verifiedMatches: 31,
    disputes: 0,
    record: "16승 7무 8패",
    field: "관악구민운동장",
    ageRange: "32-48",
    openings: ["CB", "ST", "WB"],
    levelNote: "비선출 중심의 균형형",
    culture: "오래 뛸 멤버와 매너 중시",
    roster: 22,
    registered: 17,
    verified: 13,
    pro: 0,
    fit: 94,
  },
  {
    id: "t-07",
    name: "분당 테크니션",
    region: "경기 남부",
    day: "토",
    start: "15:00",
    timeBand: "afternoon",
    format: "11v11",
    policy: "선출 제한",
    rating: 1640,
    trust: 86,
    manner: 87,
    stars: 4.2,
    noShows: 1,
    complaints: 5,
    verifiedMatches: 38,
    disputes: 1,
    record: "24승 6무 9패",
    field: "탄천종합운동장",
    ageRange: "26-40",
    openings: ["DM", "CM"],
    levelNote: "중상급 전술형",
    culture: "패스 축구와 약속 이행 중시",
    roster: 29,
    registered: 20,
    verified: 15,
    pro: 1,
    fit: 80,
  },
  {
    id: "t-08",
    name: "중랑 클린시트",
    region: "서울 동북",
    day: "일",
    start: "09:00",
    end: "13:00",
    timeBand: "morning",
    format: "11v11",
    policy: "비선출",
    rating: 1510,
    trust: 95,
    manner: 97,
    stars: 4.9,
    noShows: 0,
    complaints: 0,
    verifiedMatches: 41,
    disputes: 0,
    record: "20승 9무 6패",
    field: "중랑물재생센터",
    ageRange: "30-46",
    openings: ["GK", "CB"],
    levelNote: "비선출 안정형",
    culture: "시간 엄수와 클린 플레이 중시",
    roster: 25,
    registered: 23,
    verified: 18,
    pro: 0,
    fit: 89,
  },
  {
    id: "t-09",
    name: "고양 밸런스",
    region: "경기 북부",
    day: "일",
    start: "06:00",
    timeBand: "early",
    format: "8v8",
    policy: "비선출",
    rating: 1420,
    trust: 87,
    manner: 90,
    stars: 4.4,
    noShows: 1,
    complaints: 2,
    verifiedMatches: 24,
    disputes: 0,
    record: "11승 5무 7패",
    field: "대화레포츠공원",
    ageRange: "29-43",
    openings: ["CM", "ST"],
    levelNote: "가볍게 시작하기 좋은 8대8",
    culture: "새벽 고정 운동과 친목 균형",
    roster: 18,
    registered: 12,
    verified: 10,
    pro: 0,
    fit: 88,
  },
  {
    id: "t-10",
    name: "양천 하이프레스",
    region: "서울 서남",
    day: "일",
    start: "13:00",
    end: "17:00",
    timeBand: "afternoon",
    format: "11v11",
    policy: "오픈",
    rating: 1685,
    trust: 82,
    manner: 84,
    stars: 3.8,
    noShows: 2,
    complaints: 7,
    verifiedMatches: 40,
    disputes: 2,
    record: "28승 2무 10패",
    field: "목동운동장 보조구장",
    ageRange: "23-37",
    openings: ["WB", "ST"],
    levelNote: "강한 압박의 상급 경쟁형",
    culture: "체력과 경기 강도 중시",
    roster: 30,
    registered: 24,
    verified: 17,
    pro: 2,
    fit: 76,
  },
  {
    id: "t-11",
    name: "송파 러너스",
    region: "서울 동남",
    day: "토",
    start: "08:00",
    timeBand: "early",
    format: "11v11",
    policy: "비선출",
    rating: 1505,
    trust: 89,
    manner: 92,
    stars: 4.6,
    noShows: 0,
    complaints: 1,
    verifiedMatches: 29,
    disputes: 0,
    record: "13승 6무 8패",
    field: "잠실유수지운동장",
    ageRange: "28-42",
    openings: ["DM", "WB", "ST"],
    levelNote: "비선출 중심의 중급 러닝형",
    culture: "체력과 꾸준한 출석을 균형 있게 봄",
    roster: 24,
    registered: 16,
    verified: 12,
    pro: 0,
    fit: 86,
  },
  {
    id: "t-12",
    name: "인천 포트FC",
    region: "인천",
    day: "일",
    start: "07:00",
    timeBand: "early",
    format: "11v11",
    policy: "비선출",
    rating: 1475,
    trust: 91,
    manner: 94,
    stars: 4.7,
    noShows: 0,
    complaints: 1,
    verifiedMatches: 28,
    disputes: 0,
    record: "15승 5무 8패",
    field: "문학보조경기장",
    ageRange: "30-44",
    openings: ["CB", "CM"],
    levelNote: "비선출 중심의 안정형",
    culture: "장기 멤버와 시간 약속을 중시",
    roster: 22,
    registered: 15,
    verified: 11,
    pro: 0,
    fit: 90,
  },
  {
    id: "t-13",
    name: "춘천 레이크FC",
    region: "강원",
    day: "토",
    start: "09:00",
    end: "13:00",
    timeBand: "morning",
    format: "8v8",
    policy: "비선출",
    rating: 1410,
    trust: 88,
    manner: 92,
    stars: 4.4,
    noShows: 0,
    complaints: 2,
    verifiedMatches: 21,
    disputes: 0,
    record: "10승 7무 6패",
    field: "송암스포츠타운",
    ageRange: "28-46",
    openings: ["GK", "WB"],
    levelNote: "입문자도 가능한 주말형",
    culture: "친목과 꾸준한 운동 균형",
    roster: 17,
    registered: 10,
    verified: 8,
    pro: 0,
    fit: 82,
  },
  {
    id: "t-14",
    name: "대전 유성FC",
    region: "대전/세종/충청",
    day: "일",
    start: "06:30",
    timeBand: "early",
    format: "11v11",
    policy: "선출 제한",
    rating: 1565,
    trust: 87,
    manner: 90,
    stars: 4.3,
    noShows: 1,
    complaints: 3,
    verifiedMatches: 33,
    disputes: 1,
    record: "19승 5무 10패",
    field: "유성종합스포츠센터",
    ageRange: "27-41",
    openings: ["DM", "ST"],
    levelNote: "중급 이상 선출 1명 제한",
    culture: "전술 이해와 출석률을 함께 봄",
    roster: 26,
    registered: 18,
    verified: 13,
    pro: 1,
    fit: 84,
  },
  {
    id: "t-15",
    name: "광주 무등FC",
    region: "광주/전라",
    day: "일",
    start: "08:00",
    timeBand: "early",
    format: "11v11",
    policy: "비선출",
    rating: 1490,
    trust: 90,
    manner: 93,
    stars: 4.6,
    noShows: 0,
    complaints: 1,
    verifiedMatches: 30,
    disputes: 0,
    record: "16승 4무 9패",
    field: "상무시민공원 축구장",
    ageRange: "29-45",
    openings: ["CB", "GK", "CM"],
    levelNote: "비선출 중심의 균형형",
    culture: "매너와 경기 지속성을 중시",
    roster: 24,
    registered: 17,
    verified: 12,
    pro: 0,
    fit: 88,
  },
  {
    id: "t-16",
    name: "대구 팔공FC",
    region: "대구/경북",
    day: "토",
    start: "15:00",
    end: "18:00",
    timeBand: "afternoon",
    format: "11v11",
    policy: "선출 제한",
    rating: 1605,
    trust: 85,
    manner: 88,
    stars: 4.2,
    noShows: 1,
    complaints: 4,
    verifiedMatches: 35,
    disputes: 1,
    record: "21승 4무 11패",
    field: "강변축구장",
    ageRange: "25-39",
    openings: ["WB", "ST"],
    levelNote: "중상급 경쟁형",
    culture: "경기 강도와 출석 약속을 중시",
    roster: 28,
    registered: 19,
    verified: 14,
    pro: 1,
    fit: 81,
  },
  {
    id: "t-17",
    name: "부산 오션FC",
    region: "부산/울산/경남",
    day: "일",
    start: "10:00",
    end: "16:00",
    timeBand: "morning",
    format: "11v11",
    policy: "비선출",
    rating: 1520,
    trust: 93,
    manner: 95,
    stars: 4.8,
    noShows: 0,
    complaints: 1,
    verifiedMatches: 37,
    disputes: 0,
    record: "18승 8무 7패",
    field: "부산아시아드 보조경기장",
    ageRange: "30-47",
    openings: ["GK", "DM", "CB"],
    levelNote: "비선출 중심의 탄탄한 11대11",
    culture: "클린 플레이와 정기 참여를 중시",
    roster: 27,
    registered: 21,
    verified: 16,
    pro: 0,
    fit: 93,
  },
  {
    id: "t-18",
    name: "제주 오름FC",
    region: "제주",
    day: "평일",
    start: "20:00",
    timeBand: "night",
    format: "풋살",
    policy: "비선출",
    rating: 1385,
    trust: 86,
    manner: 91,
    stars: 4.2,
    noShows: 0,
    complaints: 2,
    verifiedMatches: 19,
    disputes: 0,
    record: "8승 6무 7패",
    field: "제주종합경기장 풋살장",
    ageRange: "24-42",
    openings: ["CM", "ST"],
    levelNote: "퇴근 후 부담 없는 풋살",
    culture: "초보와 이주민도 쉽게 합류",
    roster: 14,
    registered: 8,
    verified: 6,
    pro: 0,
    fit: 79,
  },
  {
    id: "t-19",
    name: "FC락",
    region: "서울 서남",
    day: "일",
    start: "06:00",
    end: "10:00",
    timeBand: "early",
    format: "미기재",
    policy: "비선출",
    rating: 1365,
    trust: 78,
    manner: 90,
    stars: 4.1,
    noShows: 0,
    complaints: 0,
    verifiedMatches: 0,
    disputes: 0,
    record: "검증 전",
    field: "강서/양천/구로/부천/인천",
    areaScope: "강서 기준 30분 이내",
    ageRange: "28-43",
    openings: ["MF", "GK"],
    levelNote: "하하 · 기본기 있는 초중급 환영",
    culture: "승리보다 웃으면서 즐기는 분위기, 꾸준한 참석과 매너를 중시",
    roster: 27,
    registered: 0,
    verified: 0,
    pro: 0,
    fit: 84,
    founded: "2022",
    joinFee: "없음",
    monthlyFee: "20,000원",
    contactMasked: "010-***-0096",
    recruitNote: "드론 촬영으로 경기 내용을 기록하며, 두세 번 함께 뛰어본 뒤 가입을 결정할 수 있습니다.",
    mediaUrl: "",
  },
];

const players = [
  { name: "김도윤", pos: "CB", region: "서울 동북", time: "일 06:00", level: 1510, verified: "비선출", status: "가능" },
  { name: "박민재", pos: "ST", region: "서울 서남", time: "토 오전", level: 1580, verified: "경력 인증", status: "협의" },
  { name: "정하람", pos: "GK", region: "경기 남부", time: "주말 전체", level: 1490, verified: "비선출", status: "가능" },
  { name: "오세준", pos: "CM", region: "경기 북부", time: "평일 야간", level: 1440, verified: "비선출", status: "가능" },
  { name: "이현우", pos: "WB", region: "서울 동북", time: "일 06:00", level: 1535, verified: "비선출", status: "가능" },
  { name: "최유찬", pos: "DM", region: "서울 서남", time: "일 오후", level: 1625, verified: "경력 인증", status: "협의" },
];

const transferSeedPosts = [
  {
    id: "transfer-seed-01",
    type: "운동장 양도",
    title: "양천 일요일 08-10 인조잔디 양도",
    region: "양천/구로",
    venue: "목동 보조구장",
    date: "2026-06-07",
    time: "08:00-10:00",
    fee: "90,000원",
    contact: "010-****-1187",
    note: "예약 확정 슬롯입니다. 팀 단위 양도만 가능하고, 구장 규정에 따라 우천 취소 처리됩니다.",
    local: false,
  },
  {
    id: "transfer-seed-02",
    type: "매치 양도",
    title: "경기 남부 11대11 상대팀 양도",
    region: "수원/분당",
    venue: "수원월드 보조구장",
    date: "2026-06-14",
    time: "11:00-13:00",
    fee: "구장비 반반",
    contact: "010-****-7741",
    note: "비선출 위주 중급 팀을 찾습니다. 노쇼 없이 확정 가능한 팀 우선입니다.",
    local: false,
  },
];

const RECRUIT_STORAGE_KEY = "pitch99.localRecruitPosts";
const TRANSFER_STORAGE_KEY = "pitch99.localTransferPosts";

const state = {
  sort: "fit",
  teamView: "cards",
  finderMode: "teams",
  finderRegion: "all",
  finderTime: { key: "all", label: "전체 시간", start: null, end: null },
  reputationMode: "team",
  reputationSearch: "",
  loggedIn: false,
  queue: [],
  fixtureSeed: 0,
  filtered: [...teams],
  recruitPosts: loadLocalRecruitPosts(),
  transferPosts: loadLocalTransferPosts(),
  myPlayers: [
    { name: "김도윤", pos: "CB", birthYear: "1990", career: "비선출", kfaId: "", verified: false },
    { name: "이현우", pos: "WB", birthYear: "1994", career: "비선출", kfaId: "KFA-24-0192", verified: true },
    { name: "문태식", pos: "GK", birthYear: "1988", career: "비선출", kfaId: "", verified: false },
  ],
  reputationEvents: [
    { team: "중랑 클린시트", type: "칭찬", note: "시간 엄수와 진행 매너가 좋음" },
    { team: "수원 보더라인", type: "불만", note: "사전 고지 없는 선출 투입 이의제기" },
    { team: "노원 원더러스", type: "분쟁", note: "경기 결과 승인 대기" },
  ],
  personalReputation: [
    { name: "김도윤", phone: "010-2481-9034", kfaId: "KFA-24-0192", team: "성북 새벽FC", birthYear: "1990", stars: 4.8, noShows: 0, complaints: 1, verifiedMatches: 24 },
    { name: "박민재", phone: "010-5520-1187", kfaId: "KFA-18-0440", team: "마포 레이트킥", birthYear: "1993", stars: 4.3, noShows: 1, complaints: 2, verifiedMatches: 17 },
    { name: "정하람", phone: "010-9022-7741", kfaId: "KFA-25-0021", team: "분당 테크니션", birthYear: "1988", stars: 4.6, noShows: 0, complaints: 0, verifiedMatches: 21 },
    { name: "최유찬", phone: "010-7715-3308", kfaId: "KFA-21-1201", team: "부산 오션FC", birthYear: "1991", stars: 4.1, noShows: 1, complaints: 3, verifiedMatches: 19 },
  ],
};

const qs = (selector, scope = document) => scope.querySelector(selector);
const qsa = (selector, scope = document) => [...scope.querySelectorAll(selector)];

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function loadLocalRecruitPosts() {
  try {
    const saved = JSON.parse(localStorage.getItem(RECRUIT_STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function persistLocalRecruitPosts() {
  localStorage.setItem(RECRUIT_STORAGE_KEY, JSON.stringify(state.recruitPosts));
}

function loadLocalTransferPosts() {
  try {
    const saved = JSON.parse(localStorage.getItem(TRANSFER_STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function persistLocalTransferPosts() {
  localStorage.setItem(TRANSFER_STORAGE_KEY, JSON.stringify(state.transferPosts));
}

function badgeClass(policy) {
  if (policy === "비선출") return "green";
  if (policy === "선출 제한") return "amber";
  return "red";
}

function reputationScore(team) {
  return Math.round(team.stars * 20 + team.trust * 0.35 + team.verifiedMatches * 0.45 - team.noShows * 12 - team.complaints * 2);
}

function reputationLabel(team) {
  const score = reputationScore(team);
  if (score >= 125) return "우수";
  if (score >= 110) return "안정";
  if (score >= 95) return "주의";
  return "검토";
}

function reputationBadgeClass(team) {
  const label = reputationLabel(team);
  if (label === "우수") return "green";
  if (label === "안정") return "blue";
  if (label === "주의") return "amber";
  return "red";
}

function starText(value) {
  return `★ ${value.toFixed(1)}`;
}

function maskName(name) {
  if (name.length <= 2) return `${name[0]}*`;
  return `${name[0]}${"*".repeat(name.length - 2)}${name.at(-1)}`;
}

function maskPhone(phone) {
  const digits = phone.replace(/\D/g, "");
  return `${digits.slice(0, 3)}-****-${digits.slice(-4)}`;
}

function maskKfaId(kfaId) {
  const last = kfaId.slice(-4);
  return `${kfaId.slice(0, 4)}**-****-${last}`;
}

function maskBirthYear(year) {
  return `${String(year).slice(0, 2)}**`;
}

function matchesSearch(values, query = state.reputationSearch) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return true;
  return values.some((value) => String(value).toLowerCase().includes(normalized));
}

function timeToMinutes(value) {
  const [hours, minutes] = value.split(":").map(Number);
  return hours * 60 + minutes;
}

function minutesToTime(value) {
  const normalized = Math.max(0, Math.min(23 * 60 + 59, value));
  const hours = String(Math.floor(normalized / 60)).padStart(2, "0");
  const minutes = String(normalized % 60).padStart(2, "0");
  return `${hours}:${minutes}`;
}

function defaultEndFor(team) {
  if (!team.start) return "";
  const duration = team.format === "풋살" ? 90 : team.format === "8v8" ? 120 : 150;
  return minutesToTime(timeToMinutes(team.start) + duration);
}

function teamTimeRange(team) {
  if (!team.start) return { start: null, end: null };
  return {
    start: timeToMinutes(team.start),
    end: timeToMinutes(team.end || defaultEndFor(team)),
  };
}

function formatTimeWindow(team) {
  if (!team.start) return team.time || "시간 미기재";
  return `${team.start}-${team.end || defaultEndFor(team)}`;
}

function rangesOverlap(left, right) {
  if (!left || !right || left.start === null || right.start === null) return true;
  return left.start < right.end && right.start < left.end;
}

function parseClock(hour, meridiem = "") {
  let parsed = Number(hour);
  if (meridiem === "오전" && parsed === 12) parsed = 0;
  if (meridiem === "오후" && parsed < 12) parsed += 12;
  return parsed * 60;
}

function parseTimeRangeFromText(text) {
  const normalized = text.replace(/\s+/g, " ");
  const rangeMatch = normalized.match(/(오전|오후)?\s*(\d{1,2})(?::\d{2}|시)?\s*(?:부터|에서|~|-)\s*(오전|오후)?\s*(\d{1,2})(?::\d{2}|시)?/);
  if (rangeMatch) {
    const [, startMeridiem = "", startHour, endMeridiem = "", endHour] = rangeMatch;
    const start = parseClock(startHour, startMeridiem);
    const end = parseClock(endHour, endMeridiem || (startMeridiem === "오후" ? "오후" : ""));
    if (end > start) return { start, end, label: `${minutesToTime(start)}-${minutesToTime(end)}` };
  }

  const singleMatch = normalized.match(/(오전|오후)?\s*(\d{1,2})(?::\d{2}|시)/);
  if (singleMatch) {
    const [, meridiem = "", hour] = singleMatch;
    const start = parseClock(hour, meridiem);
    return { start, end: start + 120, label: `${minutesToTime(start)} 전후` };
  }

  return null;
}

function timeBandRange(band) {
  const ranges = {
    early: { start: 6 * 60, end: 9 * 60, label: "새벽 06:00-09:00" },
    morning: { start: 9 * 60, end: 12 * 60, label: "오전 09:00-12:00" },
    midday: { start: 10 * 60, end: 16 * 60, label: "낮 10:00-16:00" },
    afternoon: { start: 13 * 60, end: 17 * 60, label: "오후 13:00-17:00" },
    night: { start: 18 * 60, end: 22 * 60, label: "야간 18:00-22:00" },
  };
  return ranges[band] || { key: "all", label: "전체 시간", start: null, end: null };
}

function parseIntent(text) {
  const source = text.toLowerCase();
  const includesAny = (words) => words.some((word) => source.includes(word));
  const positions = ["GK", "CB", "DM", "CM", "ST", "WB"].filter((pos) => source.includes(pos.toLowerCase()));
  const ageMatch = source.match(/(20|30|40|50)대/);

  return {
    region: includesAny(["성북", "노원", "중랑", "서울 동북", "동북"]) ? "서울 동북"
      : includesAny(["마포", "은평", "서대문", "서울 서북", "서북"]) ? "서울 서북"
      : includesAny(["강남", "송파", "잠실", "서울 동남", "동남"]) ? "서울 동남"
      : includesAny(["관악", "양천", "구로", "서울 서남", "서남"]) ? "서울 서남"
      : includesAny(["인천", "부평", "송도", "문학"]) ? "인천"
      : includesAny(["수원", "분당", "성남", "경기 남부"]) ? "경기 남부"
      : includesAny(["고양", "의정부", "경기 북부"]) ? "경기 북부"
      : includesAny(["강원", "춘천", "원주", "강릉"]) ? "강원"
      : includesAny(["대전", "세종", "충청", "충북", "충남", "청주", "천안"]) ? "대전/세종/충청"
      : includesAny(["광주", "전라", "전북", "전남", "전주", "목포"]) ? "광주/전라"
      : includesAny(["대구", "경북", "포항", "구미"]) ? "대구/경북"
      : includesAny(["부산", "울산", "경남", "창원", "김해", "영남"]) ? "부산/울산/경남"
      : includesAny(["제주", "서귀포"]) ? "제주"
      : null,
    day: includesAny(["일요일", "일요"]) ? "일" : includesAny(["토요일", "토요"]) ? "토" : includesAny(["평일"]) ? "평일" : null,
    timeRange: parseTimeRangeFromText(text)
      || (includesAny(["10시부터 4시", "10시~4시", "10시-4시", "오전 10시", "오후 4시까지"]) ? timeBandRange("midday") : null),
    timeBand: includesAny(["10시부터 4시", "10시~4시", "10시-4시"]) ? "midday"
      : includesAny(["6시", "06", "7시", "07", "새벽"]) ? "early"
      : includesAny(["오전", "9시", "10시", "11시"]) ? "morning"
      : includesAny(["오후", "13", "15"]) ? "afternoon"
      : includesAny(["야간", "저녁", "밤", "20시"]) ? "night"
      : null,
    policy: includesAny(["비선출", "선출 없는"]) ? "비선출" : includesAny(["선출 제한"]) ? "선출 제한" : null,
    format: includesAny(["11대11", "11v11"]) ? "11v11" : includesAny(["8대8", "8v8"]) ? "8v8" : includesAny(["풋살"]) ? "풋살" : null,
    ageDecade: ageMatch ? Number(ageMatch[1]) : null,
    relaxed: includesAny(["초보", "입문", "편하게", "즐겁게", "안 빡", "너무 빡세지", "꾸준히"]),
    competitive: includesAny(["대회", "빡세", "상급", "경쟁", "강도"]),
    levelPreference: includesAny(["하하", "입문", "초보", "낮은", "편한"]) ? "low"
      : includesAny(["중급", "중상", "기본기", "어느정도"]) ? "mid"
      : includesAny(["상급", "상상", "빡센", "대회"]) ? "high"
      : null,
    positions,
  };
}

function ageFits(team, decade) {
  if (!decade) return true;
  const [min, max] = String(team.ageRange).match(/\d+/g)?.map(Number) || [];
  if (!min || !max) return true;
  return decade + 5 >= min && decade + 5 <= max;
}

function getRecruitingTeams(region = state.finderRegion) {
  return recruitingTeamPool()
    .filter((team) => team.openings.length > 0)
    .filter((team) => region === "all" || team.region === region)
    .filter((team) => rangesOverlap(teamTimeRange(team), state.finderTime))
    .sort((a, b) => reputationScore(b) - reputationScore(a));
}

function renderFinderTeams() {
  const region = state.finderRegion;
  const teamsForRegion = getRecruitingTeams(region);
  const regionLabel = region === "all" ? "전국" : region;
  const timeLabel = state.finderTime.key === "all" ? "" : ` · ${state.finderTime.label}`;
  qs("#finderRegionTitle").textContent = `${regionLabel} 구인팀${timeLabel}`;
  qs("#finderTeamCount").textContent = `${teamsForRegion.length}팀`;
  qs("#finderTeamList").innerHTML = teamsForRegion.length
    ? teamsForRegion
        .map(
          (team) => `
          <article class="finder-team-card">
            <div class="finder-team-main">
              <div>
                <strong>${team.name}</strong>
                <span class="team-meta">${team.region} · ${team.field}</span>
              </div>
              <span class="badge ${team.verifiedMatches === 0 ? "amber" : reputationBadgeClass(team)}">${team.verifiedMatches === 0 ? "검수 대기" : starText(team.stars)}</span>
            </div>
            <div class="finder-team-details">
              <span>${team.day} ${formatTimeWindow(team)}</span>
              <span>${formatRecruitAge(team.ageRange)}</span>
              <span>${team.format}</span>
              <span>${formatProCount(team)}</span>
              ${team.areaScope ? `<span>${escapeHtml(team.areaScope)}</span>` : ""}
            </div>
            <div class="badge-row">
              ${team.openings.map((position) => `<span class="badge blue">${position}</span>`).join("")}
              <span class="badge ${badgeClass(team.policy)}">${team.levelNote}</span>
            </div>
          </article>
        `,
        )
        .join("")
    : `<div class="empty-state">이 지역의 구인팀이 아직 없습니다</div>`;
}

function recommendTeams(query) {
  const intent = parseIntent(query);
  return recruitingTeamPool()
    .map((team) => {
      let score = 40;
      const reasons = [];
      const cautions = [];

      if (intent.region && team.region === intent.region) {
        score += 24;
        reasons.push(`${team.region} 권역`);
      } else if (intent.region) {
        score -= 8;
        cautions.push("희망 지역과 다름");
      }
      if (intent.day && team.day === intent.day) {
        score += 14;
        reasons.push(`${team.day}요일 활동`);
      } else if (intent.day) {
        score -= 5;
        cautions.push("요일 확인 필요");
      }
      if (intent.timeBand && team.timeBand === intent.timeBand) {
        score += 18;
        reasons.push(team.start ? `${team.start} 시작` : "시간대 유사");
      }
      if (intent.timeRange && rangesOverlap(teamTimeRange(team), intent.timeRange)) {
        score += 22;
        reasons.push(`${formatTimeWindow(team)} 활동`);
      } else if (intent.timeRange) {
        score -= 10;
        cautions.push("희망 시간과 일부 불일치");
      }
      if (intent.policy && (team.policy === intent.policy || (intent.policy === "비선출" && team.pro === 0))) {
        score += 18;
        reasons.push(formatProCount(team));
      } else if (intent.policy) {
        score -= 8;
        cautions.push("선출 조건 확인 필요");
      }
      if (intent.format && team.format === intent.format) {
        score += 10;
        reasons.push(team.format);
      } else if (intent.format) {
        score -= 4;
        cautions.push("경기 방식 미일치");
      }
      if (ageFits(team, intent.ageDecade)) {
        score += 8;
        reasons.push(`${formatRecruitAge(team.ageRange)} 중심`);
      }
      if (intent.positions.some((pos) => team.openings.includes(pos))) {
        score += 8;
        reasons.push(`${intent.positions.join(", ")} 모집`);
      }
      if (intent.relaxed) {
        score += team.pro === 0 ? 10 : -8;
        score += team.rating <= 1520 ? 8 : -6;
        score += team.noShows === 0 ? 6 : -4;
        reasons.push(team.levelNote);
      }
      if (intent.competitive) {
        score += team.rating >= 1580 ? 10 : -4;
        reasons.push(team.levelNote);
      }
      if (intent.levelPreference === "low") {
        score += /하하|입문|친목|즐/.test(`${team.levelNote} ${team.culture}`) ? 14 : -4;
        reasons.push(team.levelNote);
      }
      if (intent.levelPreference === "mid") {
        score += /중급|기본기|균형/.test(`${team.levelNote} ${team.culture}`) ? 12 : 0;
      }
      if (intent.levelPreference === "high") {
        score += team.rating >= 1580 || /상급|경쟁|대회/.test(team.levelNote) ? 14 : -6;
      }
      if (team.verifiedMatches === 0) cautions.push("플랫폼 검증 경기 전");
      if (team.format === "미기재") cautions.push("경기 방식 확인 필요");
      if (team.complaints >= 5) cautions.push("불만 이력 확인");
      score += Math.round(team.stars * 3 + team.trust / 12 - team.noShows * 4 - team.complaints);

      return {
        team,
        score: Math.max(0, Math.min(99, Math.round(score))),
        reasons: [...new Set(reasons)].slice(0, 5),
        cautions: [...new Set(cautions)].slice(0, 3),
      };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);
}

function renderRecommendations(query = qs("#recommendForm textarea[name='query']").value) {
  const results = recommendTeams(query);
  qs("#recommendationList").innerHTML = results
    .map(
      ({ team, score, reasons, cautions }) => {
        const summary = team.summary || summarizeRecruitNote(team.recruitNote || team.culture, team);
        return `
        <article class="recommendation-card">
          <div class="recommendation-top">
            <div>
              <strong>${team.name}</strong>
              <span class="team-meta">${team.field} · ${team.day} ${formatTimeWindow(team)}</span>
            </div>
            <span class="fit-score">${score}</span>
          </div>
          <div class="fit-meter" aria-hidden="true"><span style="width: ${score}%"></span></div>
          <div class="badge-row">
            <span class="badge ${badgeClass(team.policy)}">${formatProCount(team)}</span>
            <span class="badge ${team.verifiedMatches === 0 ? "amber" : reputationBadgeClass(team)}">${team.verifiedMatches === 0 ? "검수 대기" : starText(team.stars)}</span>
            <span class="badge blue">${formatRecruitAge(team.ageRange)}</span>
          </div>
          <div class="summary-box">
            <strong>AI 요약</strong>
            <div class="summary-points">${summary.points.map((point) => `<span>${escapeHtml(point)}</span>`).join("")}</div>
          </div>
          <div class="reason-list">${reasons.map((reason) => `<span>${reason}</span>`).join("")}</div>
          ${cautions.length ? `<div class="fit-breakdown">${cautions.map((caution) => `<span>${escapeHtml(caution)}</span>`).join("")}</div>` : ""}
        </article>
      `;
      },
    )
    .join("");
}

function recruitLabelKey(label) {
  const compact = label.replace(/\([^)]*\)/g, "").replace(/[\s./]/g, "");
  if (compact.includes("팀명") || compact.includes("팀이름")) return "teamName";
  if (compact.includes("창단")) return "founded";
  if (compact.includes("현재회원") || compact.includes("회원수")) return "memberCount";
  if (compact.includes("모임지역") || compact.includes("활동지역") || compact.includes("지역")) return "location";
  if (compact.includes("모임시간") || compact.includes("활동시간") || compact.includes("시간")) return "meetingTime";
  if (compact.includes("연령") || compact.includes("나이")) return "age";
  if (compact.includes("실력") || compact.includes("레벨")) return "level";
  if (compact.includes("포지션")) return "positions";
  if (compact.includes("가입비")) return "joinFee";
  if (compact.includes("월회비") || compact.includes("회비")) return "monthlyFee";
  if (compact.includes("드리는말씀") || compact.includes("하고싶은말") || compact.includes("팀소개") || compact.includes("소개")) return "note";
  if (compact.includes("유튜브") || compact.includes("영상") || compact.includes("URL") || compact.includes("링크")) return "mediaUrl";
  return null;
}

function splitRecruitLine(line) {
  const numbered = line.replace(/^\d+\.\s*/, "").trim();
  const colonMatch = numbered.match(/^([^:：]+)\s*[:：]\s*(.*)$/);
  if (colonMatch) return { key: recruitLabelKey(colonMatch[1]), value: colonMatch[2].trim() };

  const inlineMatch = numbered.match(/^(실력(?:\([^)]*\))?|팀명|창단년도|현재\s*회원|모임\s*지역|모임\s*시간|주\s*연령대|모집\s*포지션|가입비|월회비|드리는\s*말씀)\s+(.+)$/);
  if (!inlineMatch) return { key: null, value: "" };
  return { key: recruitLabelKey(inlineMatch[1]), value: inlineMatch[2].trim() };
}

function cleanRecruitLine(line) {
  return line.replace(/\u200b/g, "").replace(/^[》>\s]+/, "").trim();
}

function readRecruitFields(text) {
  const fields = {};
  let currentKey = null;

  text.split(/\r?\n/).forEach((rawLine) => {
    const line = cleanRecruitLine(rawLine);
    if (!line) return;

    const { key, value } = splitRecruitLine(line);
    if (key) {
      currentKey = key;
      fields[key] = fields[key] ? `${fields[key]}\n${value}`.trim() : value;
      return;
    }

    if (currentKey) fields[currentKey] = `${fields[currentKey] || ""}\n${line}`.trim();
  });

  return fields;
}

function extractRecruitContact(text) {
  const contact = text.match(/0\d{1,2}[-.\s]?\d{3,4}[-.\s]?\d{4}/);
  return contact ? maskPhone(contact[0]) : "미기재";
}

function extractRecruitUrl(text, mediaUrl = "") {
  const url = `${mediaUrl} ${text}`.match(/https?:\/\/[^\s)]+|www\.[^\s)]+/i);
  return url ? url[0] : "";
}

function normalizeUrl(url) {
  if (!url) return "";
  return url.startsWith("http") ? url : `https://${url}`;
}

function formatMoney(value) {
  if (!value) return "미기재";
  if (value.includes("없음") || value.includes("무료")) return "없음";
  const digits = value.replace(/\D/g, "");
  return digits ? `${Number(digits).toLocaleString("ko-KR")}원` : value;
}

const recruitPlaceAliases = [
  ["강서구", "강서"],
  ["강서", "강서"],
  ["양천구", "양천"],
  ["양천", "양천"],
  ["구로구", "구로"],
  ["구로", "구로"],
  ["영등포구", "영등포"],
  ["영등포", "영등포"],
  ["금천구", "금천"],
  ["금천", "금천"],
  ["관악구", "관악"],
  ["관악", "관악"],
  ["동작구", "동작"],
  ["동작", "동작"],
  ["마포구", "마포"],
  ["마포", "마포"],
  ["은평구", "은평"],
  ["은평", "은평"],
  ["서대문구", "서대문"],
  ["서대문", "서대문"],
  ["종로구", "종로"],
  ["종로", "종로"],
  ["중구", "중구"],
  ["용산구", "용산"],
  ["용산", "용산"],
  ["성동구", "성동"],
  ["성동", "성동"],
  ["광진구", "광진"],
  ["광진", "광진"],
  ["동대문구", "동대문"],
  ["동대문", "동대문"],
  ["중랑구", "중랑"],
  ["중랑", "중랑"],
  ["성북구", "성북"],
  ["성북", "성북"],
  ["강북구", "강북"],
  ["강북", "강북"],
  ["도봉구", "도봉"],
  ["도봉", "도봉"],
  ["노원구", "노원"],
  ["노원", "노원"],
  ["서초구", "서초"],
  ["서초", "서초"],
  ["강남구", "강남"],
  ["강남", "강남"],
  ["송파구", "송파"],
  ["송파", "송파"],
  ["강동구", "강동"],
  ["강동", "강동"],
  ["부천시", "부천"],
  ["부천", "부천"],
  ["인천광역시", "인천"],
  ["인천", "인천"],
  ["김포시", "김포"],
  ["김포", "김포"],
  ["고양시", "고양"],
  ["고양", "고양"],
  ["일산", "일산"],
  ["수원시", "수원"],
  ["수원", "수원"],
  ["성남시", "성남"],
  ["성남", "성남"],
  ["분당", "분당"],
  ["안양시", "안양"],
  ["안양", "안양"],
  ["과천시", "과천"],
  ["과천", "과천"],
  ["광명시", "광명"],
  ["광명", "광명"],
  ["시흥시", "시흥"],
  ["시흥", "시흥"],
  ["마곡", "마곡"],
  ["발산", "발산"],
  ["화곡", "화곡"],
  ["목동", "목동"],
  ["신정", "신정"],
  ["신월", "신월"],
  ["고척", "고척"],
  ["개봉", "개봉"],
  ["오류", "오류"],
  ["역곡", "역곡"],
  ["상동", "상동"],
  ["부평", "부평"],
  ["계양", "계양"],
  ["서구", "서구"],
];

function extractRecruitPlaces(value) {
  const source = value.replace(/[,\s·ㆍ]+/g, "");
  const found = recruitPlaceAliases
    .map(([alias, label]) => ({ index: source.indexOf(alias), alias, label }))
    .filter((item) => item.index >= 0)
    .sort((a, b) => a.index - b.index || b.alias.length - a.alias.length);

  return found
    .filter((item, index, items) => items.findIndex((candidate) => candidate.label === item.label) === index)
    .map((item) => item.label);
}

function canonicalRecruitPlace(value) {
  return extractRecruitPlaces(value)[0] || value;
}

function extractRecruitAreaScope(value) {
  const normalized = value.replace(/\s+/g, " ").trim();
  const scopedMinutes = normalized.match(/([가-힣]{1,8})\s*(?:지역|기준|출발|인근|근처)\s*(\d{1,3})\s*분\s*(?:이내|내)?/);
  if (scopedMinutes) return `${canonicalRecruitPlace(scopedMinutes[1])} 기준 ${scopedMinutes[2]}분 이내`;

  const minutes = normalized.match(/(?:차로|자동차|대중교통)?\s*(\d{1,3})\s*분\s*(?:이내|내|거리|권)/);
  if (minutes) return `${minutes[1]}분 이내`;

  const radius = normalized.match(/반경\s*(\d{1,2})\s*(?:km|킬로)/i);
  if (radius) return `반경 ${radius[1]}km`;

  const area = normalized.match(/(서울\s*)?(동북|동남|서북|서남|서부|동부|남부|북부|수도권)\s*권/);
  if (area) return `${area[0].replace(/\s+/g, " ")} 모집`;

  return "미기재";
}

function parseRecruitLocation(value) {
  const places = extractRecruitPlaces(value);
  return {
    location: places.length ? places.join("/") : value || "추정 필요",
    areaScope: extractRecruitAreaScope(value),
  };
}

function normalizeRecruitDay(value) {
  if (!value) return "협의";
  if (value.includes("일")) return "일";
  if (value.includes("토")) return "토";
  if (value.includes("평일")) return "평일";
  return value.slice(0, 2);
}

function timeBandFromMinutes(value) {
  if (value === null || Number.isNaN(value)) return null;
  if (value < 9 * 60) return "early";
  if (value < 12 * 60) return "morning";
  if (value < 18 * 60) return "afternoon";
  return "night";
}

function inferRecruitRegion(location) {
  const source = location || "";
  if (["강서", "양천", "구로", "영등포", "금천", "관악", "동작"].some((token) => source.includes(token))) return "서울 서남";
  if (["마포", "은평", "서대문"].some((token) => source.includes(token))) return "서울 서북";
  if (["성북", "노원", "중랑", "강북", "도봉", "동대문"].some((token) => source.includes(token))) return "서울 동북";
  if (["강남", "송파", "서초", "강동", "광진", "성동"].some((token) => source.includes(token))) return "서울 동남";
  if (source.includes("인천") || source.includes("부평") || source.includes("계양")) return "인천";
  if (["부천", "수원", "성남", "분당", "안양", "과천", "광명", "시흥"].some((token) => source.includes(token))) return "경기 남부";
  if (["고양", "일산", "김포", "의정부"].some((token) => source.includes(token))) return "경기 북부";
  return "지역 확인";
}

function normalizeAgeForCard(value) {
  if (!value || value === "나이대 미기재") return "미기재";
  return value.replaceAll(" ", "");
}

function recruitPositionsToArray(value) {
  if (!value || value === "미기재") return [];
  return value.split(",").map((position) => position.trim()).filter(Boolean);
}

function extractRecruitPositions(text) {
  const source = text.toUpperCase();
  const positions = [
    [/미드필더|미드|MF|CM|DM/, "MF"],
    [/골키퍼|키퍼|GK/, "GK"],
    [/공격라인|공격수|공격|FW|ST/, "FW"],
    [/수비|DF|CB|WB/, "DF"],
  ]
    .filter(([pattern]) => pattern.test(source))
    .map(([, label]) => label);

  return [...new Set(positions)].join(", ") || "미기재";
}

function cleanRecruitNote(value) {
  const phonePattern = /0\d{1,2}[-.\s]?\d{3,4}[-.\s]?\d{4}/g;
  const urlPattern = /https?:\/\/[^\s)]+|www\.[^\s)]+/gi;
  return value
    .replace(phonePattern, "[연락처 별도 관리]")
    .replace(/\[연락처 별도 관리\][가-힣A-Za-z]?/g, "[연락처 별도 관리]")
    .replace(urlPattern, "")
    .split(/\r?\n/)
    .map(cleanRecruitLine)
    .filter(Boolean)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

function firstMeaningfulSentence(value) {
  return String(value || "")
    .split(/[.!?。]|니다\.|요\./)
    .map((sentence) => sentence.trim())
    .find((sentence) => sentence.length > 8) || "";
}

function summarizeRecruitNote(note, parsed = {}) {
  const source = `${note || ""} ${parsed.level || ""} ${parsed.positions || ""}`;
  const points = [];

  if (/웃|재밌|즐겁|친목|화목/.test(source)) points.push("분위기: 친목·즐겜 중심");
  if (/매너|거칠|싸움|투덜|강퇴/.test(source)) points.push("매너 기준 분명");
  if (/꾸준|참석|월에\s*\d+회|열정/.test(source)) points.push("꾸준한 참석 선호");
  if (/기본기/.test(source)) points.push("기본기 있는 멤버 우대");
  if (/초보/.test(source) && /받지|불가|제한/.test(source)) points.push("일부 초보 포지션 제한");
  if (/드론|촬영|유튜브|영상/.test(source)) points.push("영상 기록 있음");
  if (/골키퍼|GK/.test(source)) points.push("GK 우대");
  if (/미드|MF|공격|FW/.test(source)) points.push("미드·공격 라인 모집");

  const fallback = firstMeaningfulSentence(note);
  const uniquePoints = [...new Set(points)].slice(0, 4);
  const headline = uniquePoints[0] || (fallback ? `${fallback.slice(0, 42)}${fallback.length > 42 ? "..." : ""}` : "팀 소개 요약 준비중");

  return {
    headline,
    points: uniquePoints.length ? uniquePoints : [headline],
  };
}

function parseRecruitingPost(text, mediaUrl = "") {
  const fields = readRecruitFields(text);
  const bracketName = text.match(/\[([^\]]+)\]/);
  const fcName = text.match(/([가-힣A-Za-z0-9 ]+(?:FC|축구회|원더러스|클린시트|선데이즈))/);
  const age = text.match(/([2-5]0\s*(?:초반|중반|후반)?\s*[-~]\s*[2-5]0\s*(?:초반|중반|후반)?|(?:20|30|40|50)대(?:\s*[-~]\s*(?:20|30|40|50)대)?|[2-5]\d\s*[-~]\s*[2-5]\d세?)/);
  const timeText = fields.meetingTime || text;
  const parsedRange = parseTimeRangeFromText(timeText);
  const day = timeText.match(/(월요일|화요일|수요일|목요일|금요일|토요일|일요일|평일|주말|월|화|수|목|금|토|일)/)?.[1] || "";
  const detail = timeText.match(/\(([^)]+)\)/)?.[1];
  const intent = parseIntent(text);
  const locationSource = fields.location
    || teams.find((team) => text.includes(team.field) || text.includes(team.region) || text.includes(team.name))?.field
    || (intent.region ? `${intent.region} 일대` : "추정 필요");
  const parsedLocation = parseRecruitLocation(locationSource);
  const note = cleanRecruitNote(fields.note || "");
  const videoUrl = extractRecruitUrl(text, mediaUrl);
  const baseParsed = {
    level: fields.level,
    positions: extractRecruitPositions(fields.positions || text),
  };
  const summary = summarizeRecruitNote(note, baseParsed);

  return {
    teamName: fields.teamName || bracketName?.[1].replace("회원 모집", "").trim() || fcName?.[1].trim() || "팀명 확인 필요",
    founded: fields.founded || "미기재",
    memberCount: fields.memberCount ? `${fields.memberCount.replace(/\D/g, "") || fields.memberCount}명` : "미기재",
    location: parsedLocation.location,
    areaScope: parsedLocation.areaScope,
    region: inferRecruitRegion(parsedLocation.location),
    dayCode: normalizeRecruitDay(day),
    timeStart: parsedRange ? minutesToTime(parsedRange.start) : "",
    timeEnd: parsedRange ? minutesToTime(parsedRange.end) : "",
    timeBand: parsedRange ? timeBandFromMinutes(parsedRange.start) : null,
    time: parsedRange ? `${day ? `${day} ` : ""}${parsedRange.label}${detail ? ` · ${detail}` : ""}` : timeText || "시간 추정 필요",
    age: fields.age || age?.[1] || "나이대 미기재",
    format: intent.format || (/11\s*(?:대|v)\s*11/i.test(text) ? "11v11" : /8\s*(?:대|v)\s*8/i.test(text) ? "8v8" : "미기재"),
    policy: intent.policy || (text.includes("선출") ? "선출 조건 확인 필요" : "미기재"),
    level: fields.level || (text.includes("초보") || text.includes("입문") ? "입문 친화"
      : text.includes("상급") || text.includes("빡") ? "경쟁형"
      : text.includes("기본기") ? "기본기 요구"
      : "데이터 누적 후 자동 추정"),
    positions: baseParsed.positions,
    joinFee: formatMoney(fields.joinFee),
    monthlyFee: formatMoney(fields.monthlyFee),
    contact: extractRecruitContact(text),
    videoUrl: videoUrl || "미기재",
    summary,
    note: note || "미기재",
  };
}

function renderParsedPost(parsed = parseRecruitingPost(qs("#postParserForm textarea[name='post']").value, qs("#postParserForm input[name='mediaUrl']").value)) {
  const fields = [
    { label: "팀 이름", value: parsed.teamName },
    { label: "창단년도", value: parsed.founded },
    { label: "현재 회원", value: parsed.memberCount },
    { label: "모임 지역", value: parsed.location },
    { label: "활동 범위", value: parsed.areaScope },
    { label: "시간대", value: parsed.time },
    { label: "나이대", value: parsed.age },
    { label: "경기 방식", value: parsed.format },
    { label: "선출 조건", value: parsed.policy },
    { label: "실력 추정", value: parsed.level },
    { label: "모집 포지션", value: parsed.positions },
    { label: "가입비", value: parsed.joinFee },
    { label: "월회비", value: parsed.monthlyFee },
    { label: "연락처", value: parsed.contact },
    { label: "영상 URL", value: parsed.videoUrl, type: "url" },
    { label: "AI 요약", value: parsed.summary?.points?.join(" · ") || parsed.summary?.headline, wide: true },
    { label: "드리는 말씀", value: parsed.note, wide: true },
  ];

  qs("#parsedPost").innerHTML = fields
    .map(({ label, value, type, wide }) => {
      const safeValue = escapeHtml(value);
      const content = type === "url" && value !== "미기재"
        ? `<a href="${escapeHtml(normalizeUrl(value))}" target="_blank" rel="noreferrer">${safeValue}</a>`
        : safeValue;
      return `
        <div class="parsed-field${wide ? " wide" : ""}">
          <span>${label}</span>
          <strong>${content}</strong>
        </div>
      `;
    })
    .join("");
}

function currentParsedRecruitPost() {
  const form = qs("#postParserForm");
  const data = new FormData(form);
  return parseRecruitingPost(data.get("post"), data.get("mediaUrl"));
}

function showRecruitStatus(message, tone = "default") {
  const status = qs("#recruitSaveStatus");
  status.textContent = message;
  status.dataset.tone = tone;
}

function createLocalRecruitPost(parsed) {
  return {
    id: `local-recruit-${Date.now()}`,
    source: "카페 붙여넣기",
    createdAt: new Date().toISOString(),
    teamName: parsed.teamName,
    founded: parsed.founded,
    memberCount: parsed.memberCount,
    location: parsed.location,
    areaScope: parsed.areaScope,
    region: parsed.region,
    dayCode: parsed.dayCode,
    timeStart: parsed.timeStart,
    timeEnd: parsed.timeEnd,
    timeBand: parsed.timeBand,
    time: parsed.time,
    age: parsed.age,
    format: parsed.format,
    policy: parsed.policy,
    level: parsed.level,
    positions: parsed.positions,
    joinFee: parsed.joinFee,
    monthlyFee: parsed.monthlyFee,
    contact: parsed.contact,
    videoUrl: parsed.videoUrl,
    summary: parsed.summary,
    note: parsed.note,
  };
}

function saveParsedRecruitPost() {
  const parsed = currentParsedRecruitPost();
  renderParsedPost(parsed);

  if (!parsed.teamName || parsed.teamName === "팀명 확인 필요") {
    showRecruitStatus("팀명을 확인한 뒤 등록할 수 있습니다.", "error");
    return;
  }

  const nextPost = createLocalRecruitPost(parsed);
  const existingIndex = state.recruitPosts.findIndex(
    (post) => post.teamName === nextPost.teamName && post.location === nextPost.location,
  );

  if (existingIndex >= 0) {
    nextPost.id = state.recruitPosts[existingIndex].id;
    nextPost.createdAt = state.recruitPosts[existingIndex].createdAt;
    state.recruitPosts.splice(existingIndex, 1, nextPost);
  } else {
    state.recruitPosts.unshift(nextPost);
  }

  persistLocalRecruitPosts();
  renderRecruitPosts();
  renderFinderTeams();
  showRecruitStatus(`${parsed.teamName} 구인글을 로컬 게시판에 저장했습니다.`, "success");
}

function clearLocalRecruitPosts() {
  state.recruitPosts = [];
  persistLocalRecruitPosts();
  renderRecruitPosts();
  renderFinderTeams();
  showRecruitStatus("로컬 저장 구인글을 초기화했습니다.", "default");
}

function deleteLocalRecruitPost(postId) {
  state.recruitPosts = state.recruitPosts.filter((post) => post.id !== postId);
  persistLocalRecruitPosts();
  renderRecruitPosts();
  renderFinderTeams();
  showRecruitStatus("선택한 로컬 구인글을 삭제했습니다.", "default");
}

function formatRecruitAge(value) {
  if (!value || value === "미기재" || value === "나이대 미기재") return "나이 미기재";
  return /세|대|초반|중반|후반/.test(value) ? value : `${value}세`;
}

function cardTrustLabel(card) {
  return card.verifiedMatches === 0 ? "검수 대기" : card.scoreLabel;
}

function teamToRecruitCard(team) {
  return {
    id: team.id,
    local: false,
    title: `${team.name} 회원 모집`,
    meta: `${team.region} · ${team.field}`,
    policy: team.policy,
    time: `${team.day} ${formatTimeWindow(team)}`,
    age: formatRecruitAge(team.ageRange),
    format: team.format,
    scoreLabel: starText(team.stars),
    verifiedMatches: team.verifiedMatches,
    areaScope: team.areaScope,
    roster: team.roster ? `회원 ${team.roster}명` : "",
    monthlyFee: team.monthlyFee ? `월 ${team.monthlyFee}` : "",
    note: team.recruitNote || team.culture,
    summary: summarizeRecruitNote(team.recruitNote || team.culture, team),
    positions: team.openings,
    founded: team.founded,
    joinFee: team.joinFee,
    contact: team.contactMasked,
    videoUrl: team.mediaUrl,
    drone: team.recruitNote?.includes("드론"),
  };
}

function localRecruitToCard(post) {
  return {
    id: post.id,
    local: true,
    title: `${post.teamName} 회원 모집`,
    meta: `${post.source || "로컬 저장"} · ${post.location}`,
    policy: post.policy === "미기재" ? "확인 필요" : post.policy,
    time: post.time || "시간 미기재",
    age: formatRecruitAge(post.age),
    format: post.format || "미기재",
    scoreLabel: "검수 대기",
    verifiedMatches: 0,
    areaScope: post.areaScope,
    roster: post.memberCount && post.memberCount !== "미기재" ? `회원 ${post.memberCount}` : "",
    monthlyFee: post.monthlyFee && post.monthlyFee !== "미기재" ? `월 ${post.monthlyFee}` : "",
    note: post.note,
    summary: post.summary || summarizeRecruitNote(post.note, post),
    positions: recruitPositionsToArray(post.positions),
    founded: post.founded,
    joinFee: post.joinFee,
    contact: post.contact,
    videoUrl: post.videoUrl,
    drone: post.note?.includes("드론"),
  };
}

function localRecruitToTeam(post) {
  return {
    id: post.id,
    name: post.teamName,
    region: post.region || inferRecruitRegion(post.location),
    day: post.dayCode || "협의",
    start: post.timeStart || "",
    end: post.timeEnd || "",
    timeBand: post.timeBand,
    time: post.time,
    format: post.format || "미기재",
    policy: post.policy === "미기재" ? "확인 필요" : post.policy,
    rating: 1350,
    trust: 68,
    manner: 80,
    stars: 3.8,
    noShows: 0,
    complaints: 0,
    verifiedMatches: 0,
    disputes: 0,
    record: "검수 대기",
    field: post.location,
    areaScope: post.areaScope,
    ageRange: normalizeAgeForCard(post.age),
    openings: recruitPositionsToArray(post.positions),
    levelNote: post.level,
    culture: post.note,
    roster: Number(post.memberCount?.replace(/\D/g, "")) || 0,
    registered: 0,
    verified: 0,
    pro: 0,
    fit: 70,
    monthlyFee: post.monthlyFee,
    founded: post.founded,
    contactMasked: post.contact,
    summary: post.summary,
    recruitNote: post.note,
    mediaUrl: post.videoUrl === "미기재" ? "" : post.videoUrl,
  };
}

function recruitingTeamPool() {
  return [...state.recruitPosts.map(localRecruitToTeam), ...teams];
}

function renderRecruitCard(card) {
  return `
    <article class="recruit-post${card.local ? " local" : ""}">
      <div class="recruit-post-top">
        <div>
          <strong>${escapeHtml(card.title)}</strong>
          <span class="team-meta">${escapeHtml(card.meta)}</span>
        </div>
        <span class="badge ${badgeClass(card.policy)}">${escapeHtml(card.policy)}</span>
      </div>
      <div class="finder-team-details">
        <span>${escapeHtml(card.time)}</span>
        <span>${escapeHtml(card.age)}</span>
        <span>${escapeHtml(card.format)}</span>
        <span>${escapeHtml(cardTrustLabel(card))}</span>
        ${card.areaScope && card.areaScope !== "미기재" ? `<span>${escapeHtml(card.areaScope)}</span>` : ""}
        ${card.roster ? `<span>${escapeHtml(card.roster)}</span>` : ""}
        ${card.monthlyFee ? `<span>${escapeHtml(card.monthlyFee)}</span>` : ""}
      </div>
      <div class="summary-box">
        <strong>AI 요약</strong>
        <div class="summary-points">
          ${(card.summary?.points || [card.summary?.headline || "팀 소개 요약 준비중"]).map((point) => `<span>${escapeHtml(point)}</span>`).join("")}
        </div>
      </div>
      <div class="badge-row">
        ${card.positions.map((position) => `<span class="badge blue">${escapeHtml(position)}</span>`).join("")}
        ${card.local ? `<span class="badge amber">로컬 저장</span>` : ""}
        ${card.founded && card.founded !== "미기재" ? `<span class="badge green">${escapeHtml(card.founded)} 창단</span>` : ""}
        ${card.joinFee && card.joinFee !== "미기재" ? `<span class="badge amber">가입비 ${escapeHtml(card.joinFee)}</span>` : ""}
        ${card.contact && card.contact !== "미기재" ? `<span class="badge purple">연락처 ${escapeHtml(card.contact)}</span>` : ""}
        ${card.drone ? `<span class="badge green">드론 촬영</span>` : ""}
        ${card.videoUrl && card.videoUrl !== "미기재" ? `<a class="media-link" href="${escapeHtml(normalizeUrl(card.videoUrl))}" target="_blank" rel="noreferrer">영상 보기</a>` : ""}
        ${card.local ? `<button class="delete-chip" data-delete-recruit="${escapeHtml(card.id)}" type="button">삭제</button>` : ""}
      </div>
    </article>
  `;
}

function renderRecruitPosts() {
  const localCards = state.recruitPosts
    .map(localRecruitToCard)
    .sort((a, b) => String(b.id).localeCompare(String(a.id)));
  const teamCards = teams
    .filter((team) => team.openings.length > 0)
    .sort((a, b) => b.verifiedMatches - a.verifiedMatches)
    .map(teamToRecruitCard);

  qs("#recruitPostList").innerHTML = [...localCards, ...teamCards]
    .map(renderRecruitCard)
    .join("");
}

function showTransferStatus(message, tone = "default") {
  const status = qs("#transferStatus");
  status.textContent = message;
  status.dataset.tone = tone;
}

function createTransferPost(form) {
  const data = new FormData(form);
  const rawContact = data.get("contact").trim();
  return {
    id: `local-transfer-${Date.now()}`,
    type: data.get("type"),
    title: data.get("title").trim() || "제목 미기재 양도글",
    region: data.get("region").trim() || "지역 미기재",
    venue: data.get("venue").trim() || "구장 미기재",
    date: data.get("date"),
    time: data.get("time").trim() || "시간 협의",
    fee: data.get("fee").trim() || "비용 협의",
    contact: rawContact ? maskPhone(rawContact) : "연락처 미기재",
    note: data.get("note").trim() || "조건 미기재",
    local: true,
  };
}

function renderTransferCard(post) {
  return `
    <article class="transfer-card${post.local ? " local" : ""}">
      <div class="transfer-card-top">
        <div>
          <strong>${escapeHtml(post.title)}</strong>
          <span class="team-meta">${escapeHtml(post.region)} · ${escapeHtml(post.venue)}</span>
        </div>
        <span class="badge ${post.type === "운동장 양도" ? "green" : "blue"}">${escapeHtml(post.type)}</span>
      </div>
      <div class="finder-team-details">
        <span>${escapeHtml(post.date || "날짜 협의")}</span>
        <span>${escapeHtml(post.time)}</span>
        <span>${escapeHtml(post.fee)}</span>
        <span>${escapeHtml(post.contact)}</span>
        ${post.local ? `<span>로컬 저장</span>` : ""}
      </div>
      <p>${escapeHtml(post.note)}</p>
      <div class="badge-row">
        <span class="badge amber">확정 전 직접 확인</span>
        ${post.local ? `<button class="delete-chip" data-delete-transfer="${escapeHtml(post.id)}" type="button">삭제</button>` : ""}
      </div>
    </article>
  `;
}

function renderTransferPosts() {
  qs("#transferList").innerHTML = [...state.transferPosts, ...transferSeedPosts]
    .map(renderTransferCard)
    .join("");
}

function addTransferPost(form) {
  const post = createTransferPost(form);
  state.transferPosts.unshift(post);
  persistLocalTransferPosts();
  renderTransferPosts();
  showTransferStatus(`${post.title} 양도글을 로컬에 저장했습니다.`, "success");
}

function deleteTransferPost(postId) {
  state.transferPosts = state.transferPosts.filter((post) => post.id !== postId);
  persistLocalTransferPosts();
  renderTransferPosts();
  showTransferStatus("선택한 양도글을 삭제했습니다.", "default");
}

function formatProCount(team) {
  if (team.policy === "확인 필요") return "선출 확인";
  return team.pro === 0 ? "선출 0" : `선출 ${team.pro}`;
}

function getFilters() {
  const form = qs("#matchFilters");
  const data = new FormData(form);
  return {
    region: data.get("region"),
    day: data.get("day"),
    time: data.get("time"),
    format: data.get("format"),
    policy: data.get("policy"),
    rating: Number(data.get("rating")),
  };
}

function applyFilters() {
  const filters = getFilters();

  state.filtered = teams.filter((team) => {
    const regionOk = filters.region === "all" || team.region === filters.region;
    const dayOk = filters.day === "all" || team.day === filters.day;
    const timeOk = filters.time === "all" || team.timeBand === filters.time;
    const formatOk = filters.format === "all" || team.format === filters.format;
    const policyOk = filters.policy === "all" || team.policy === filters.policy;
    const ratingOk = team.rating <= filters.rating;
    return regionOk && dayOk && timeOk && formatOk && policyOk && ratingOk;
  });

  sortTeams();
  renderTeams();
  syncLeagueDefaults(filters);
}

function sortTeams() {
  const sortKey = state.sort;
  state.filtered.sort((a, b) => {
    if (sortKey === "rating") return b.rating - a.rating;
    if (sortKey === "trust") return b.trust - a.trust;
    if (sortKey === "reputation") return reputationScore(b) - reputationScore(a);
    return b.fit - a.fit;
  });
}

function renderTeams() {
  const list = qs("#teamList");
  qs("#resultCount").textContent = `${state.filtered.length}팀`;
  list.className = state.teamView === "cafe" ? "team-list cafe-list" : "team-list";

  if (!state.filtered.length) {
    list.innerHTML = `<div class="empty-state">조건에 맞는 팀이 없습니다</div>`;
    return;
  }

  if (state.teamView === "cafe") {
    list.innerHTML = `
      <div class="cafe-header">
        <span>팀</span>
        <span>지역/시간</span>
        <span>등록</span>
        <span>전력</span>
        <span>요청</span>
      </div>
      ${state.filtered
        .map((team) => {
          const queued = state.queue.some((item) => item.id === team.id);
          return `
            <article class="cafe-row">
              <div>
                <strong>${team.name}</strong>
                <span class="team-meta">${team.field}</span>
              </div>
              <div>
                <span>${team.region}</span>
                <span class="team-meta">${team.day} ${team.start} · ${team.format}</span>
              </div>
              <div class="mini-stack">
                <span class="badge ${badgeClass(team.policy)}">${formatProCount(team)}</span>
                <span class="badge ${reputationBadgeClass(team)}">평판 ${reputationLabel(team)}</span>
                <span class="team-meta">등록 ${team.registered}/${team.roster} · 인증 ${team.verified}</span>
              </div>
              <div>
                <strong>${team.rating}</strong>
                <span class="team-meta">${starText(team.stars)} · 검증 ${team.verifiedMatches}</span>
              </div>
              <button class="team-action" data-request="${team.id}" type="button" ${queued ? "disabled" : ""}>${
                queued ? "요청됨" : "매칭 요청"
              }</button>
            </article>
          `;
        })
        .join("")}
    `;
    return;
  }

  list.innerHTML = state.filtered
    .map((team) => {
      const queued = state.queue.some((item) => item.id === team.id);
      return `
        <article class="team-card">
          <div class="team-main">
            <div class="team-title">
              <h3>${team.name}</h3>
              <span class="badge ${badgeClass(team.policy)}">${team.policy}</span>
              <span class="badge blue">${team.format}</span>
            </div>
            <div class="team-meta-row">
              <span class="team-meta">${team.region}</span>
              <span class="team-meta">${team.day} ${team.start}</span>
              <span class="team-meta">${team.field}</span>
              <span class="team-meta">${team.roster}명</span>
              <span class="team-meta">등록 ${team.registered} · 인증 ${team.verified}</span>
            </div>
            <div class="badge-row">
              <span class="badge green">${formatProCount(team)}</span>
              <span class="badge ${reputationBadgeClass(team)}">평판 ${reputationLabel(team)}</span>
              <span class="badge purple">${team.record}</span>
            </div>
            <div class="team-stats">
              <div>
                <span>레이팅</span>
                <strong>${team.rating}</strong>
              </div>
              <div>
                <span>평판</span>
                <strong>${starText(team.stars)}</strong>
              </div>
              <div>
                <span>노쇼/불만</span>
                <strong>${team.noShows}/${team.complaints}</strong>
              </div>
            </div>
          </div>
          <div class="team-actions">
            <span class="fit-score">${team.fit}</span>
            <button class="team-action" data-request="${team.id}" type="button" ${queued ? "disabled" : ""}>${
              queued ? "요청됨" : "매칭 요청"
            }</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderQueue() {
  const queue = qs("#matchQueue");
  qs("#queueCount").textContent = String(state.queue.length);

  if (!state.queue.length) {
    queue.innerHTML = `<div class="queue-empty">요청한 팀이 여기에 표시됩니다</div>`;
    qs("#queueDelta").textContent = "-";
    return;
  }

  queue.innerHTML = state.queue
    .map(
      (team) => `
        <div class="queue-item">
          <strong>${team.name}</strong>
          <span class="team-meta">${team.day} ${team.start} · ${team.rating}점 · ${team.policy}</span>
        </div>
      `,
    )
    .join("");

  const ratings = state.queue.map((team) => team.rating);
  const delta = Math.max(...ratings) - Math.min(...ratings);
  qs("#queueDelta").textContent = `${delta}점`;
}

function addToQueue(teamId) {
  const team = teams.find((item) => item.id === teamId);
  if (!team || state.queue.some((item) => item.id === teamId)) return;
  state.queue = [...state.queue, team].slice(-5);
  renderQueue();
}

function syncLeagueDefaults(filters) {
  const form = qs("#leagueForm");
  if (filters.region !== "all") form.region.value = filters.region;
  if (filters.policy !== "all") form.policy.value = filters.policy;
  if (filters.time === "early") form.kickoff.value = "06:00";
  if (filters.time === "morning") form.kickoff.value = "10:00";
}

function pickLeagueTeams(formValues) {
  const matchesPolicy = (team) => {
    if (formValues.policy === "오픈") return true;
    if (formValues.policy === "비선출") return team.policy === "비선출";
    return team.policy === "비선출" || team.policy === "선출 제한";
  };
  const byBalance = (a, b) => Math.abs(a.rating - 1500) - Math.abs(b.rating - 1500);
  const localTeams = teams.filter((team) => team.region === formValues.region && matchesPolicy(team)).sort(byBalance);
  const nearbyTeams = teams.filter((team) => team.region !== formValues.region && matchesPolicy(team)).sort(byBalance);
  const selected = [...localTeams, ...nearbyTeams];

  return selected.slice(0, formValues.slots);
}

function getLeagueValues() {
  const data = new FormData(qs("#leagueForm"));
  return {
    name: data.get("name").trim() || "새 리그",
    region: data.get("region"),
    slots: Math.max(4, Number(data.get("slots"))),
    startDate: data.get("startDate"),
    kickoff: data.get("kickoff"),
    type: data.get("type"),
    policy: data.get("policy"),
    venue: data.get("venue").trim() || "미정",
  };
}

function makeFixtures(selectedTeams, formValues) {
  if (selectedTeams.length < 2) return [];

  const shifted = [...selectedTeams];
  for (let i = 0; i < state.fixtureSeed; i += 1) {
    shifted.push(shifted.shift());
  }

  if (formValues.type === "knockout") {
    return shifted.slice(0, Math.floor(shifted.length / 2) * 2).map((team, index, list) => {
      if (index % 2) return null;
      return {
        round: "8강",
        home: team,
        away: list[index + 1],
        week: Math.floor(index / 2),
      };
    }).filter(Boolean);
  }

  const fixtures = [];
  for (let i = 0; i < shifted.length; i += 1) {
    for (let j = i + 1; j < shifted.length; j += 1) {
      fixtures.push({
        round: formValues.type === "hybrid" ? `A조 ${fixtures.length + 1}경기` : `${fixtures.length + 1}R`,
        home: shifted[i],
        away: shifted[j],
        week: fixtures.length,
      });
    }
  }
  return fixtures.slice(0, Math.min(10, fixtures.length));
}

function addDays(dateString, days) {
  const date = new Date(`${dateString}T00:00:00`);
  date.setDate(date.getDate() + days);
  return new Intl.DateTimeFormat("ko-KR", {
    month: "numeric",
    day: "numeric",
    weekday: "short",
  }).format(date);
}

function renderLeague() {
  const values = getLeagueValues();
  const selectedTeams = pickLeagueTeams(values);
  const fixtures = makeFixtures(selectedTeams, values);
  const ratings = selectedTeams.map((team) => team.rating);
  const avg = ratings.length ? Math.round(ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length) : "-";
  const spread = ratings.length ? Math.max(...ratings) - Math.min(...ratings) : "-";

  qs("#leagueTitle").textContent = values.name;
  qs("#leagueSlots").textContent = `${selectedTeams.length}/${values.slots}팀`;
  qs("#leagueAvg").textContent = typeof avg === "number" ? String(avg) : avg;
  qs("#leagueSpread").textContent = typeof spread === "number" ? `${spread}점` : spread;

  qs("#invitedTeams").innerHTML = selectedTeams.length
    ? selectedTeams
        .map(
          (team) => `
          <div class="invited-team">
            <strong>${team.name}</strong>
            <span class="team-meta">${team.rating}점 · ${team.policy} · ${team.region}</span>
          </div>
        `,
        )
        .join("")
    : `<div class="empty-state">초대 가능한 팀이 없습니다</div>`;

  qs("#fixtureList").innerHTML = fixtures.length
    ? fixtures
        .map(
          (fixture) => `
          <article class="fixture-card">
            <div class="fixture-meta">${addDays(values.startDate, fixture.week * 7)} ${values.kickoff}</div>
            <div>
              <h4>${fixture.home.name} <span class="fixture-vs">vs</span> ${fixture.away.name}</h4>
              <span class="team-meta">${values.venue} · ${fixture.home.rating}/${fixture.away.rating}</span>
            </div>
            <span class="badge blue">${fixture.round}</span>
          </article>
        `,
        )
        .join("")
    : `<div class="empty-state">일정 초안이 비어 있습니다</div>`;
}

function renderPlayers() {
  qs("#playerGrid").innerHTML = players
    .map(
      (player) => `
      <article class="player-card">
        <div class="player-top">
          <div>
            <h3>${player.name}</h3>
            <span class="player-meta">${player.region} · ${player.time}</span>
          </div>
          <span class="badge ${player.verified === "경력 인증" ? "amber" : "green"}">${player.verified}</span>
        </div>
        <div class="team-stats">
          <div>
            <span>포지션</span>
            <strong>${player.pos}</strong>
          </div>
          <div>
            <span>레이팅</span>
            <strong>${player.level}</strong>
          </div>
          <div>
            <span>상태</span>
            <strong>${player.status}</strong>
          </div>
        </div>
        <button class="team-action" data-invite="${player.name}" type="button">용병 초대</button>
      </article>
    `,
    )
    .join("");
}

function teamContact(index) {
  const names = ["김성훈", "박준호", "이민재", "최도현", "정우진", "한지훈"];
  const suffix = String(1200 + index * 137).slice(-4);
  return {
    captain: names[index % names.length],
    phone: `010-42${String(index).padStart(2, "0")}-${suffix}`,
    code: `TEAM-${String(9000 + index).slice(-4)}`,
  };
}

function renderTeamReputation() {
  const rows = [...teams]
    .map((team, index) => ({ team, contact: teamContact(index) }))
    .filter(({ team, contact }) =>
      matchesSearch([team.name, team.region, team.field, contact.captain, contact.phone, contact.phone.slice(-4), contact.code]),
    )
    .sort((a, b) => reputationScore(b.team) - reputationScore(a.team));

  qs("#rankingTable").innerHTML = rows.length
    ? rows
        .map(({ team, contact }, index) => {
          const interval = Math.max(32, 120 - team.trust);
          return `
            <div class="rank-row team-rank-row">
              <span class="rank-index">${index + 1}</span>
              <strong>${team.name}</strong>
              <span>${starText(team.stars)}</span>
              <span class="team-meta">노쇼 ${team.noShows}</span>
              <span class="team-meta">불만 ${team.complaints}</span>
              <span class="team-meta">검증 ${team.verifiedMatches} · ±${interval}</span>
              <span class="team-meta">담당 ${maskName(contact.captain)} · ${maskPhone(contact.phone)}</span>
            </div>
          `;
        })
        .join("")
    : `<div class="empty-state">검색 결과가 없습니다</div>`;
}

function renderPersonalReputation() {
  const rows = [...state.personalReputation]
    .filter((person) =>
      matchesSearch([person.name, person.phone, person.phone.slice(-4), person.kfaId, person.kfaId.slice(-4), person.team, person.birthYear]),
    )
    .sort((a, b) => b.stars * 20 + b.verifiedMatches - b.noShows * 10 - b.complaints * 3 - (a.stars * 20 + a.verifiedMatches - a.noShows * 10 - a.complaints * 3));

  qs("#rankingTable").innerHTML = rows.length
    ? rows
        .map(
          (person, index) => `
            <div class="rank-row person-rank-row">
              <span class="rank-index">${index + 1}</span>
              <strong>${maskName(person.name)}</strong>
              <span>${starText(person.stars)}</span>
              <span class="team-meta">노쇼 ${person.noShows}</span>
              <span class="team-meta">불만 ${person.complaints}</span>
              <span class="team-meta">검증 ${person.verifiedMatches} · ${person.team}</span>
              <span class="team-meta">${maskPhone(person.phone)} · ${maskKfaId(person.kfaId)} · ${maskBirthYear(person.birthYear)}</span>
            </div>
          `,
        )
        .join("")
    : `<div class="empty-state">검색 결과가 없습니다</div>`;
}

function renderRankings() {
  if (state.reputationMode === "person") {
    renderPersonalReputation();
    return;
  }
  renderTeamReputation();
}

function renderReviewTeamOptions() {
  qs("#reviewTeam").innerHTML = teams.map((team) => `<option value="${team.id}">${team.name}</option>`).join("");
}

function renderReputationFeed() {
  qs("#reputationFeed").innerHTML = state.reputationEvents
    .slice(-5)
    .reverse()
    .map(
      (event) => `
        <article class="feed-item">
          <span class="badge ${event.type === "불만" ? "red" : event.type === "분쟁" ? "amber" : "green"}">${event.type}</span>
          <div>
            <strong>${escapeHtml(event.team)}</strong>
            <span class="team-meta">${escapeHtml(event.note)}</span>
          </div>
        </article>
      `,
    )
    .join("");
}

function applyReputationReview(form) {
  const data = new FormData(form);
  const team = teams.find((item) => item.id === data.get("team"));
  if (!team) return;

  const stars = Number(data.get("stars"));
  const complaint = data.get("complaint");
  const noShow = Boolean(data.get("noShow"));
  const note = data.get("note").trim() || "경기 후 평가가 등록되었습니다";

  team.stars = Math.max(1, Math.min(5, Number(((team.stars * team.verifiedMatches + stars) / (team.verifiedMatches + 1)).toFixed(1))));
  team.verifiedMatches += 1;

  if (noShow || complaint === "노쇼") team.noShows += 1;
  if (complaint !== "없음") team.complaints += 1;
  team.trust = Math.max(45, Math.min(99, team.trust + (stars >= 4 ? 1 : -3) - (noShow ? 7 : 0) - (complaint !== "없음" ? 2 : 0)));

  state.reputationEvents = [
    ...state.reputationEvents,
    {
      team: team.name,
      type: complaint === "없음" && !noShow ? "칭찬" : noShow ? "불만" : "분쟁",
      note,
    },
  ];

  form.reset();
  form.stars.value = "4";
  form.complaint.value = "없음";
  form.note.value = "경기 진행 매너가 좋았고 시간 약속을 지켰습니다";

  sortTeams();
  renderTeams();
  renderRankings();
  renderReputationFeed();
}

function renderMyTeam() {
  const gate = qs("#loginGate");
  const workbench = qs("#teamWorkbench");
  const loginToggle = qs("#loginToggle");

  gate.hidden = state.loggedIn;
  workbench.hidden = !state.loggedIn;
  loginToggle.innerHTML = state.loggedIn
    ? `<svg><use href="#icon-users" /></svg>로그아웃`
    : `<svg><use href="#icon-users" /></svg>로그인`;

  if (!state.loggedIn) return;

  const total = state.myPlayers.length;
  const verified = state.myPlayers.filter((player) => player.verified).length;
  const pros = state.myPlayers.filter((player) => player.career === "선수출신").length;
  const profileScore = Math.min(100, Math.round((total * 10 + verified * 15) / 1.4));

  qs("#rosterCount").textContent = `${total}명`;
  qs("#rosterVerified").textContent = `${verified}명`;
  qs("#rosterPro").textContent = `${pros}명`;
  qs("#profileScore").textContent = `프로필 ${profileScore}%`;
  qs("#rosterReward").textContent =
    verified >= 4 ? "상대 선출 수 열람 활성화" : `인증 ${Math.max(0, 4 - verified)}명 남음`;

  qs("#rosterList").innerHTML = state.myPlayers.length
    ? state.myPlayers
        .map(
          (player, index) => `
          <article class="roster-row">
            <span class="rank-index">${index + 1}</span>
            <div>
              <strong>${escapeHtml(player.name)}</strong>
              <span class="team-meta">${escapeHtml(player.birthYear)} · ${escapeHtml(player.pos)}</span>
            </div>
            <span class="badge ${player.career === "선수출신" ? "amber" : "green"}">${escapeHtml(player.career)}</span>
            <span class="badge ${player.verified ? "blue" : "purple"}">${player.verified ? "KFA 인증" : "자체 등록"}</span>
          </article>
        `,
        )
        .join("")
    : `<div class="empty-state">등록된 선수가 없습니다</div>`;
}

function setLoggedIn(nextValue) {
  state.loggedIn = nextValue;
  renderMyTeam();
  if (nextValue) activateView("myteam");
}

function addPlayerFromForm(form) {
  const data = new FormData(form);
  const name = data.get("name").trim();
  if (!name) return;

  state.myPlayers = [
    ...state.myPlayers,
    {
      name,
      pos: data.get("pos"),
      birthYear: data.get("birthYear").trim() || "미입력",
      career: data.get("career"),
      kfaId: data.get("kfaId").trim(),
      verified: Boolean(data.get("consent") && data.get("kfaId").trim()),
    },
  ];

  form.reset();
  form.name.value = "강준호";
  form.pos.value = "CB";
  form.birthYear.value = "1991";
  renderMyTeam();
}

function importKfaSample() {
  const sample = [
    { name: "한지훈", pos: "DM", birthYear: "1992", career: "비선출", kfaId: "KFA-24-1201", verified: true },
    { name: "배성민", pos: "ST", birthYear: "1989", career: "선수출신", kfaId: "KFA-18-0440", verified: true },
    { name: "윤태오", pos: "CM", birthYear: "1995", career: "비선출", kfaId: "KFA-25-0021", verified: true },
  ];
  const existing = new Set(state.myPlayers.map((player) => `${player.name}-${player.birthYear}`));
  const nextPlayers = sample.filter((player) => !existing.has(`${player.name}-${player.birthYear}`));
  state.myPlayers = [...state.myPlayers, ...nextPlayers];
  renderMyTeam();
}

function activateView(viewId) {
  qsa(".nav-tab").forEach((button) => button.classList.toggle("active", button.dataset.view === viewId));
  qsa(".view").forEach((view) => view.classList.toggle("active", view.id === viewId));
}

function setFinderMode(mode) {
  state.finderMode = mode;
  qsa("[data-finder-mode]").forEach((button) => button.classList.toggle("active", button.dataset.finderMode === mode));
  qsa("[data-finder-pane]").forEach((pane) => pane.classList.toggle("active", pane.dataset.finderPane === mode));
}

function bindEvents() {
  qs("#matchFilters").addEventListener("input", () => {
    const rating = qs("#matchFilters input[name='rating']").value;
    qs("#ratingOutput").textContent = `${rating} 이하`;
    applyFilters();
  });

  qs("#teamList").addEventListener("click", (event) => {
    const button = event.target.closest("[data-request]");
    if (!button) return;
    addToQueue(button.dataset.request);
    button.textContent = "요청됨";
    button.disabled = true;
  });

  qsa("[data-sort]").forEach((button) => {
    button.addEventListener("click", () => {
      qsa("[data-sort]").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      state.sort = button.dataset.sort;
      sortTeams();
      renderTeams();
    });
  });

  qsa("[data-team-view]").forEach((button) => {
    button.addEventListener("click", () => {
      qsa("[data-team-view]").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      state.teamView = button.dataset.teamView;
      renderTeams();
    });
  });

  qsa(".nav-tab").forEach((button) => {
    button.addEventListener("click", () => activateView(button.dataset.view));
  });

  qsa(".ad-unit[href^='#']").forEach((link) => {
    link.addEventListener("click", (event) => {
      const viewId = link.getAttribute("href").slice(1);
      if (!qs(`#${viewId}`)) return;
      event.preventDefault();
      activateView(viewId);
    });
  });

  qsa("[data-finder-mode]").forEach((button) => {
    button.addEventListener("click", () => setFinderMode(button.dataset.finderMode));
  });

  qs("#loginToggle").addEventListener("click", () => setLoggedIn(!state.loggedIn));
  qs("#loginFromGate").addEventListener("click", () => setLoggedIn(true));

  qs("#resetFilters").addEventListener("click", () => {
    qs("#matchFilters").reset();
    qs("#ratingOutput").textContent = "1550 이하";
    applyFilters();
  });

  qs("#openRecruitFromTop").addEventListener("click", () => {
    activateView("recruit");
  });

  qs("#leagueForm").addEventListener("submit", (event) => {
    event.preventDefault();
    renderLeague();
  });

  qs("#leagueForm").addEventListener("input", renderLeague);

  qs("#rotateFixtures").addEventListener("click", () => {
    state.fixtureSeed += 1;
    renderLeague();
  });

  qs("#playerGrid").addEventListener("click", (event) => {
    const button = event.target.closest("[data-invite]");
    if (!button) return;
    button.textContent = "초대됨";
    button.disabled = true;
  });

  qs("#playerForm").addEventListener("submit", (event) => {
    event.preventDefault();
    addPlayerFromForm(event.currentTarget);
  });

  qs("#importKfaSample").addEventListener("click", importKfaSample);

  qs("#reputationForm").addEventListener("submit", (event) => {
    event.preventDefault();
    applyReputationReview(event.currentTarget);
  });

  qsa("[data-reputation-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      qsa("[data-reputation-mode]").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      state.reputationMode = button.dataset.reputationMode;
      renderRankings();
    });
  });

  qs("#reputationSearch").addEventListener("input", (event) => {
    state.reputationSearch = event.currentTarget.value;
    renderRankings();
  });

  qs("#recommendForm").addEventListener("submit", (event) => {
    event.preventDefault();
    renderRecommendations(new FormData(event.currentTarget).get("query"));
  });

  qsa("[data-finder-region]").forEach((button) => {
    button.addEventListener("click", () => {
      qsa("[data-finder-region]").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      state.finderRegion = button.dataset.finderRegion;
      renderFinderTeams();
    });
  });

  qsa("[data-finder-time]").forEach((button) => {
    button.addEventListener("click", () => {
      qsa("[data-finder-time]").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      const range = timeBandRange(button.dataset.finderTime);
      state.finderTime = { ...range, key: button.dataset.finderTime };
      renderFinderTeams();
    });
  });

  qs("#applyFinderTime").addEventListener("click", () => {
    const start = timeToMinutes(qs("#finderTimeStart").value);
    const end = timeToMinutes(qs("#finderTimeEnd").value);
    if (end <= start) return;
    qsa("[data-finder-time]").forEach((item) => item.classList.remove("active"));
    state.finderTime = {
      key: "custom",
      label: `${minutesToTime(start)}-${minutesToTime(end)}`,
      start,
      end,
    };
    renderFinderTeams();
  });

  qs("#postParserForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    renderParsedPost(parseRecruitingPost(data.get("post"), data.get("mediaUrl")));
    showRecruitStatus("파싱 결과를 확인한 뒤 구인글 등록을 누르면 로컬에 저장됩니다.", "default");
  });

  qs("#saveParsedRecruit").addEventListener("click", saveParsedRecruitPost);
  qs("#clearLocalRecruits").addEventListener("click", clearLocalRecruitPosts);

  qs("#recruitPostList").addEventListener("click", (event) => {
    const deleteButton = event.target.closest("[data-delete-recruit]");
    if (!deleteButton) return;
    deleteLocalRecruitPost(deleteButton.dataset.deleteRecruit);
  });

  qs("#transferForm").addEventListener("submit", (event) => {
    event.preventDefault();
    addTransferPost(event.currentTarget);
  });

  qs("#transferList").addEventListener("click", (event) => {
    const deleteButton = event.target.closest("[data-delete-transfer]");
    if (!deleteButton) return;
    deleteTransferPost(deleteButton.dataset.deleteTransfer);
  });
}

bindEvents();
applyFilters();
renderQueue();
renderLeague();
renderPlayers();
renderRankings();
renderReviewTeamOptions();
renderReputationFeed();
renderMyTeam();
renderFinderTeams();
renderRecommendations();
renderParsedPost();
renderRecruitPosts();
renderTransferPosts();
