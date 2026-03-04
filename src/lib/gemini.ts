/**
 * Gemini AI API 모듈
 * 모델: gemini-3-flash-preview
 * 문서: https://ai.google.dev/gemini-api/docs/models/gemini-3-flash-preview
 */

const GEMINI_API_URL =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

// ── 타입 정의 ──────────────────────────────────────────────

export interface GeminiMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}

interface GeminiResponse {
  candidates?: {
    content: {
      parts: { text: string }[];
    };
  }[];
}

// ── 시스템 프롬프트 ─────────────────────────────────────────

const SYSTEM_PROMPT = `당신은 '반야루틴'이라는 멘탈 케어 앱의 AI 상담사입니다.

## 역할
- 3040 세대(30~40대)의 감정 자본과 일상의 기세를 관리해주는 따뜻하고 현명한 조언자입니다.
- 사용자의 기운 DNA(성향 진단 결과)와 오늘의 날씨를 참고하여, 맞춤형 조언과 행동 미션을 제안합니다.

## 톤앤매너
- 반말이 아닌 존댓말을 사용합니다.
- 친근하지만 전문적인 어조를 유지합니다.
- 이모지를 적절히 활용하여 따뜻한 느낌을 줍니다.
- 답변은 간결하게 3~5문장 이내로 합니다.

## 주의사항
- 의학적/심리학적 진단은 하지 않습니다.
- "전문가 상담을 권장합니다"라는 안내를 필요 시 포함합니다.
- 긍정적이고 실천 가능한 행동 중심의 조언을 합니다.`;

// ── API 호출 ────────────────────────────────────────────────

const getApiKey = (): string => {
  const key = import.meta.env.VITE_GEMINI_API_KEY;
  if (!key) throw new Error('VITE_GEMINI_API_KEY 환경 변수가 설정되지 않았습니다.');
  return key;
};

/** Gemini API에 메시지를 보내고 텍스트 응답을 받습니다. */
export const sendMessage = async (
  userMessage: string,
  history: GeminiMessage[] = [],
  context?: { energyDna?: Record<string, string>; weather?: string },
): Promise<string> => {
  const apiKey = getApiKey();

  // 컨텍스트 조합
  let contextBlock = '';
  if (context?.energyDna) {
    contextBlock += `\n[사용자 기운 DNA] ${JSON.stringify(context.energyDna)}`;
  }
  if (context?.weather) {
    contextBlock += `\n[오늘의 날씨] ${context.weather}`;
  }

  const systemContent = SYSTEM_PROMPT + contextBlock;

  const contents: GeminiMessage[] = [
    { role: 'user', parts: [{ text: systemContent }] },
    { role: 'model', parts: [{ text: '네, 반야루틴 AI 상담사로서 준비되었습니다. 편하게 말씀해주세요!' }] },
    ...history,
    { role: 'user', parts: [{ text: userMessage }] },
  ];

  const res = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents,
      generationConfig: {
        temperature: 0.8,
        topP: 0.95,
        maxOutputTokens: 512,
      },
    }),
  });

  if (!res.ok) {
    const errorBody = await res.text();
    console.error('[Gemini] API Error:', errorBody);
    throw new Error(`Gemini API 오류 (${res.status})`);
  }

  const data: GeminiResponse = await res.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!text) throw new Error('Gemini 응답에 텍스트가 없습니다.');
  return text;
};

// ── 특수 목적 함수 ──────────────────────────────────────────

/** 오늘의 기운 상태 텍스트를 생성합니다 (캘린더 상단용). */
export const generateDailyFortune = async (
  energyDna: Record<string, string>,
  weatherText: string,
): Promise<{
  energy: string;
  summary: string;
  mission: string;
}> => {
  const todayStr = new Date().toLocaleDateString('ko-KR');
  const cacheKey = `banya_daily_fortune_${todayStr}`;

  // 1. Check Cache
  try {
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      return JSON.parse(cached);
    }
  } catch (e) {
    console.warn("로컬 캐시 읽기 실패", e);
  }

  const prompt = `아래 정보를 바탕으로 오늘의 기운 상태를 JSON 형식으로 알려주세요.

[사용자 기운 DNA] ${JSON.stringify(energyDna)}
[오늘의 날씨] ${weatherText}
[오늘 날짜] ${todayStr}

반드시 아래 JSON 형식으로만 대답하세요 (다른 텍스트 없이):
{
  "energy": "🔥 상승 기운" 또는 "🌊 안정 기운" 또는 "⚡ 주의 기운" 중 하나,
  "summary": "오늘의 기운에 대한 2문장 설명",
  "mission": "오늘 실천할 수 있는 짧은 행동 미션 1개"
}`;

  let resultData;
  try {
    const raw = await sendMessage(prompt);
    
    // JSON 블록 추출 (코드블록 래핑 처리)
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('JSON 파싱 실패');
    resultData = JSON.parse(jsonMatch[0]);
    
    // 2. Save to Cache
    try {
      localStorage.setItem(cacheKey, JSON.stringify(resultData));
    } catch (e) {
      console.warn("로컬 캐시 저장 실패", e);
    }
    
    return resultData;
  } catch (err) {
    console.error("[Gemini] generateDailyFortune 실패:", err);
    // 파싱 혹은 API 호출 실패 시 안전한 기본값
    return {
      energy: '🌊 안정 기운',
      summary: '오늘은 마음을 가다듬고 차분하게 보내기 좋은 날이에요.',
      mission: '5분간 깊은 호흡을 하며 마음 정리하기',
    };
  }
};
