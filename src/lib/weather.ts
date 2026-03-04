/**
 * 기상청 단기예보 조회서비스 API 모듈
 * API: VilageFcstInfoService_2.0
 * 문서: https://www.data.go.kr/data/15084084/openapi.do
 */

const KMA_BASE_URL =
  'http://apis.data.go.kr/1360000/VilageFcstInfoService_2.0';

// ── 타입 정의 ──────────────────────────────────────────────

/** 초단기실황 응답 아이템 */
export interface UltraSrtNcstItem {
  baseDate: string;
  baseTime: string;
  category: string; // T1H, RN1, UUU, VVV, REH, PTY, VEC, WSD
  nx: number;
  ny: number;
  obsrValue: string;
}

/** 단기예보 응답 아이템 */
export interface VilageFcstItem {
  baseDate: string;
  baseTime: string;
  category: string; // TMP, SKY, POP, PTY, PCP, REH, SNO, TMN, TMX …
  fcstDate: string;
  fcstTime: string;
  fcstValue: string;
  nx: number;
  ny: number;
}

/** 앱에서 사용할 간소화된 날씨 정보 */
export interface WeatherSummary {
  temperature: string;     // 기온 (℃)
  sky: string;             // 하늘상태 텍스트
  skyCode: string;         // 하늘상태 코드 (1,3,4)
  precipType: string;      // 강수형태 텍스트
  precipTypeCode: string;  // 강수형태 코드
  humidity: string;        // 습도 (%)
  windSpeed: string;       // 풍속 (m/s)
  precipitation: string;   // 1시간 강수량
}

// ── 코드 → 텍스트 매핑 ─────────────────────────────────────

const SKY_CODE: Record<string, string> = {
  '1': '맑음',
  '3': '구름많음',
  '4': '흐림',
};

const PTY_CODE: Record<string, string> = {
  '0': '없음',
  '1': '비',
  '2': '비/눈',
  '3': '눈',
  '4': '소나기',
  '5': '빗방울',
  '6': '빗방울눈날림',
  '7': '눈날림',
};

// ── 날짜/시간 헬퍼 ──────────────────────────────────────────

/** YYYYMMDD 포맷 반환 */
const formatDate = (d: Date): string => {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}${mm}${dd}`;
};

/** 초단기실황용 base_time (정시, 10분 이후 호출) */
const getUltraSrtBaseTime = (now: Date): { baseDate: string; baseTime: string } => {
  const h = now.getHours();
  const m = now.getMinutes();

  // 현재 시각이 10분 이전이면 한 시간 전을 사용
  let targetHour = m < 10 ? h - 1 : h;
  let targetDate = new Date(now);

  if (targetHour < 0) {
    targetHour = 23;
    targetDate.setDate(targetDate.getDate() - 1);
  }

  return {
    baseDate: formatDate(targetDate),
    baseTime: String(targetHour).padStart(2, '0') + '00',
  };
};

/** 단기예보용 가장 최근 발표 시각
 *  발표시각: 0200, 0500, 0800, 1100, 1400, 1700, 2000, 2300
 *  API 제공은 발표 10분 이후 */
const getVilageFcstBaseTime = (now: Date): { baseDate: string; baseTime: string } => {
  const baseTimes = [2, 5, 8, 11, 14, 17, 20, 23];
  const h = now.getHours();
  const m = now.getMinutes();

  // 현재 시간 기준 가장 최근 발표 시각
  let latest = baseTimes[0];
  let targetDate = new Date(now);

  for (const bt of baseTimes) {
    if (h > bt || (h === bt && m >= 10)) {
      latest = bt;
    }
  }

  // 02시 10분 이전이면 전날 23시 발표 사용
  if (h < 2 || (h === 2 && m < 10)) {
    latest = 23;
    targetDate.setDate(targetDate.getDate() - 1);
  }

  return {
    baseDate: formatDate(targetDate),
    baseTime: String(latest).padStart(2, '0') + '00',
  };
};

// ── 위경도 → 격자 변환 (Lambert Conformal Conic Projection) ──

interface GridCoord {
  nx: number;
  ny: number;
}

/** 위도/경도를 기상청 격자 좌표(X, Y)로 변환 */
export const latLonToGrid = (lat: number, lon: number): GridCoord => {
  const RE = 6371.00877; // 지구 반경 (km)
  const GRID = 5.0;      // 격자 간격 (km)
  const SLAT1 = 30.0;    // 표준위도 1
  const SLAT2 = 60.0;    // 표준위도 2
  const OLON = 126.0;    // 기준점 경도
  const OLAT = 38.0;     // 기준점 위도
  const XO = 210 / GRID; // 기준점 X좌표
  const YO = 675 / GRID; // 기준점 Y좌표

  const DEGRAD = Math.PI / 180.0;

  const re = RE / GRID;
  const slat1 = SLAT1 * DEGRAD;
  const slat2 = SLAT2 * DEGRAD;
  const olon = OLON * DEGRAD;
  const olat = OLAT * DEGRAD;

  let sn = Math.tan(Math.PI * 0.25 + slat2 * 0.5) / Math.tan(Math.PI * 0.25 + slat1 * 0.5);
  sn = Math.log(Math.cos(slat1) / Math.cos(slat2)) / Math.log(sn);
  let sf = Math.tan(Math.PI * 0.25 + slat1 * 0.5);
  sf = (Math.pow(sf, sn) * Math.cos(slat1)) / sn;
  let ro = Math.tan(Math.PI * 0.25 + olat * 0.5);
  ro = (re * sf) / Math.pow(ro, sn);

  let ra = Math.tan(Math.PI * 0.25 + lat * DEGRAD * 0.5);
  ra = (re * sf) / Math.pow(ra, sn);
  let theta = lon * DEGRAD - olon;
  if (theta > Math.PI) theta -= 2.0 * Math.PI;
  if (theta < -Math.PI) theta += 2.0 * Math.PI;
  theta *= sn;

  const nx = Math.floor(ra * Math.sin(theta) + XO + 1.5);
  const ny = Math.floor(ro - ra * Math.cos(theta) + YO + 1.5);

  return { nx, ny };
};

// ── 서울 기본 좌표 (사용자 위치 없을 때 폴백) ──────────────

/** 서울 시청 격자 좌표 */
export const SEOUL_GRID: GridCoord = { nx: 60, ny: 127 };

// ── API 호출 함수 ───────────────────────────────────────────

/** 공통 fetch 래퍼 */
const fetchKMA = async <T>(
  endpoint: string,
  params: Record<string, string>,
): Promise<T[]> => {
  const apiKey = import.meta.env.VITE_KMA_API_KEY;
  if (!apiKey) {
    console.warn('[Weather] VITE_KMA_API_KEY 환경 변수가 설정되지 않았습니다.');
    return [];
  }

  const url = new URL(`${KMA_BASE_URL}/${endpoint}`);
  url.searchParams.set('serviceKey', apiKey);
  url.searchParams.set('dataType', 'JSON');
  url.searchParams.set('numOfRows', '100');
  url.searchParams.set('pageNo', '1');
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));

  const res = await fetch(url.toString());
  if (!res.ok) throw new Error(`KMA API error: ${res.status}`);

  const json = await res.json();

  const header = json?.response?.header;
  if (header?.resultCode !== '00') {
    throw new Error(`KMA API: ${header?.resultMsg ?? 'UNKNOWN_ERROR'}`);
  }

  return (json?.response?.body?.items?.item ?? []) as T[];
};

/** 초단기실황 조회 */
export const getUltraSrtNcst = async (
  grid: GridCoord = SEOUL_GRID,
): Promise<UltraSrtNcstItem[]> => {
  const now = new Date();
  const { baseDate, baseTime } = getUltraSrtBaseTime(now);

  return fetchKMA<UltraSrtNcstItem>('getUltraSrtNcst', {
    base_date: baseDate,
    base_time: baseTime,
    nx: String(grid.nx),
    ny: String(grid.ny),
  });
};

/** 단기예보 조회 */
export const getVilageFcst = async (
  grid: GridCoord = SEOUL_GRID,
): Promise<VilageFcstItem[]> => {
  const now = new Date();
  const { baseDate, baseTime } = getVilageFcstBaseTime(now);

  return fetchKMA<VilageFcstItem>('getVilageFcst', {
    base_date: baseDate,
    base_time: baseTime,
    nx: String(grid.nx),
    ny: String(grid.ny),
  });
};

// ── 간소화된 날씨 요약 가져오기 ─────────────────────────────

/** 현재 날씨 요약 (초단기실황 기반) */
export const getCurrentWeatherSummary = async (
  grid: GridCoord = SEOUL_GRID,
): Promise<WeatherSummary> => {
  const items = await getUltraSrtNcst(grid);

  const find = (cat: string) =>
    items.find((i) => i.category === cat)?.obsrValue ?? '-';

  const ptyCode = find('PTY');

  return {
    temperature: find('T1H'),
    sky: '-',                // 초단기실황에는 SKY 없음, 필요 시 초단기예보 호출
    skyCode: '-',
    precipType: PTY_CODE[ptyCode] ?? '알 수 없음',
    precipTypeCode: ptyCode,
    humidity: find('REH'),
    windSpeed: find('WSD'),
    precipitation: find('RN1'),
  };
};

/** 오늘 단기예보 요약 (단기예보 기반, 가장 가까운 시간대) */
export const getTodayForecastSummary = async (
  grid: GridCoord = SEOUL_GRID,
): Promise<WeatherSummary> => {
  const items = await getVilageFcst(grid);
  const now = new Date();
  const todayStr = formatDate(now);
  const currentHour = String(now.getHours()).padStart(2, '0') + '00';

  // 오늘 날짜의 현재 시간 이후 첫 예보 시간의 데이터만 필터
  const todayItems = items.filter(
    (i) => i.fcstDate === todayStr && i.fcstTime >= currentHour,
  );

  if (todayItems.length === 0) {
    return {
      temperature: '-', sky: '-', skyCode: '-',
      precipType: '-', precipTypeCode: '-',
      humidity: '-', windSpeed: '-', precipitation: '-',
    };
  }

  const targetTime = todayItems[0].fcstTime;
  const slotItems = todayItems.filter((i) => i.fcstTime === targetTime);

  const find = (cat: string) =>
    slotItems.find((i) => i.category === cat)?.fcstValue ?? '-';

  const skyCode = find('SKY');
  const ptyCode = find('PTY');

  return {
    temperature: find('TMP'),
    sky: SKY_CODE[skyCode] ?? '-',
    skyCode,
    precipType: PTY_CODE[ptyCode] ?? '없음',
    precipTypeCode: ptyCode,
    humidity: find('REH'),
    windSpeed: find('WSD'),
    precipitation: find('PCP'),
  };
};

/** AI 프롬프트용 날씨 텍스트 생성 */
export const getWeatherTextForAI = async (
  grid: GridCoord = SEOUL_GRID,
): Promise<string> => {
  try {
    const current = await getCurrentWeatherSummary(grid);
    const forecast = await getTodayForecastSummary(grid);

    const parts: string[] = [];

    if (current.temperature !== '-') {
      parts.push(`현재 기온 ${current.temperature}℃`);
    }
    if (current.humidity !== '-') {
      parts.push(`습도 ${current.humidity}%`);
    }
    if (current.precipType !== '없음' && current.precipType !== '-') {
      parts.push(`강수: ${current.precipType}`);
    }

    if (forecast.sky !== '-') {
      parts.push(`하늘: ${forecast.sky}`);
    }
    if (forecast.temperature !== '-') {
      parts.push(`예보 기온 ${forecast.temperature}℃`);
    }

    return parts.length > 0
      ? `오늘의 날씨: ${parts.join(', ')}`
      : '날씨 정보를 가져올 수 없습니다.';
  } catch (err) {
    console.error('[Weather] AI 텍스트 생성 실패:', err);
    return '날씨 정보를 가져올 수 없습니다.';
  }
};
