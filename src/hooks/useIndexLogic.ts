import { useState, useEffect } from "react";
import { generateDailyFortune } from "@/lib/gemini";
import { getWeatherTextForAI, SEOUL_GRID } from "@/lib/weather";

interface Fortune {
  energy: string;
  summary: string;
  mission: string;
}

/** 로컬 스토리지에서 에너지 DNA 불러오기 */
const getEnergyDna = (): Record<string, string> => {
  try {
    const saved = localStorage.getItem("banya_energy_dna");
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
};

/** 이번 주 완료 현황 계산 */
const getWeeklyStatus = (): boolean[] => {
  const today = new Date();
  const dayOfWeek = today.getDay(); // 0=일요일
  const result: boolean[] = [];

  for (let i = 0; i < 7; i++) {
    const diff = i - dayOfWeek;
    const d = new Date(today);
    d.setDate(today.getDate() + diff);

    const ym = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    try {
      const saved = localStorage.getItem(`banya_completed_${ym}`);
      const completed: number[] = saved ? JSON.parse(saved) : [];
      result.push(completed.includes(d.getDate()));
    } catch {
      result.push(false);
    }
  }
  return result;
};

export function useIndexLogic() {
  const [fortune, setFortune] = useState<Fortune | null>(null);
  const [loading, setLoading] = useState(true);
  const [weeklyStatus, setWeeklyStatus] = useState<boolean[]>(Array(7).fill(false));
  const energyDna = getEnergyDna();
  const hasCompletedOnboarding = Object.keys(energyDna).length > 0;

  useEffect(() => {
    setWeeklyStatus(getWeeklyStatus());
  }, []);

  // AI 기운 생성
  useEffect(() => {
    let cancelled = false;

    const fetchFortune = async () => {
      setLoading(true);
      try {
        let weatherText = "날씨 정보 없음";
        try {
          weatherText = await getWeatherTextForAI(SEOUL_GRID);
        } catch { /* 날씨 실패 무시 */ }

        const result = await generateDailyFortune(energyDna, weatherText);
        if (!cancelled) setFortune(result);
      } catch (err) {
        console.error("[Home] AI fortune 생성 실패:", err);
        if (!cancelled) {
          setFortune({
            energy: "🌊 안정 기운",
            summary: "오늘은 차분하게 하루를 준비해보세요.",
            mission: "따뜻한 차 한 잔 마시며 5분 명상하기",
          });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchFortune();
    return () => { cancelled = true; };
  }, []);

  const energyColorMap: Record<string, string> = {
    "🔥 상승 기운": "text-success",
    "🌊 안정 기운": "text-info",
    "⚡ 주의 기운": "text-warning",
  };

  return {
    fortune,
    loading,
    weeklyStatus,
    hasCompletedOnboarding,
    energyColorMap,
  };
}
