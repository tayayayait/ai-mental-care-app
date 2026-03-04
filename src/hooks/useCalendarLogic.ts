import { useState, useEffect } from "react";
import { generateDailyFortune } from "@/lib/gemini";
import {
  getWeatherTextForAI,
  getCurrentWeatherSummary,
  getTodayForecastSummary,
  SEOUL_GRID,
  type WeatherSummary,
} from "@/lib/weather";

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

const getEnergyDna = (): Record<string, string> => {
  try {
    const saved = localStorage.getItem("banya_energy_dna");
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
};

const getCompletedDates = (yearMonth: string): number[] => {
  try {
    const saved = localStorage.getItem(`banya_completed_${yearMonth}`);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const toggleMissionComplete = (yearMonth: string, day: number): number[] => {
  const current = getCompletedDates(yearMonth);
  const updated = current.includes(day)
    ? current.filter((d) => d !== day)
    : [...current, day];
  localStorage.setItem(`banya_completed_${yearMonth}`, JSON.stringify(updated));
  return updated;
};

interface DailyFortune {
  energy: string;
  summary: string;
  mission: string;
}

export function useCalendarLogic() {
  const today = new Date();
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [selectedDay, setSelectedDay] = useState<number | null>(today.getDate());
  const [fortune, setFortune] = useState<DailyFortune | null>(null);
  const [weather, setWeather] = useState<WeatherSummary | null>(null);
  const [weatherText, setWeatherText] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [completedDates, setCompletedDates] = useState<number[]>([]);

  const yearMonth = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}`;

  // 완료 날짜 로드
  useEffect(() => {
    setCompletedDates(getCompletedDates(yearMonth));
  }, [yearMonth]);

  // 페이지 진입 시 날씨 + AI 기운 자동 로드
  useEffect(() => {
    let cancelled = false;

    const loadTodayData = async () => {
      setLoading(true);
      const energyDna = getEnergyDna();

      // 1) 날씨 데이터 가져오기 (초단기실황 + 단기예보 결합)
      let wText = "날씨 정보를 가져올 수 없습니다.";
      try {
        const [current, forecast, text] = await Promise.all([
          getCurrentWeatherSummary(SEOUL_GRID),
          getTodayForecastSummary(SEOUL_GRID),
          getWeatherTextForAI(SEOUL_GRID),
        ]);
        if (!cancelled) {
          // 초단기실황(기온/습도/풍속) + 단기예보(하늘상태) 결합
          setWeather({
            ...current,
            sky: forecast.sky !== '-' ? forecast.sky : current.sky,
            skyCode: forecast.skyCode !== '-' ? forecast.skyCode : current.skyCode,
          });
          setWeatherText(text);
          wText = text;
        }
      } catch (e) {
        console.warn("[Calendar] 날씨 API 호출 실패:", e);
      }

      // 2) AI 기운 생성 (초기진단 + 날씨 결합)
      try {
        const result = await generateDailyFortune(energyDna, wText);
        if (!cancelled) setFortune(result);
      } catch (e) {
        console.error("[Calendar] AI 기운 생성 실패:", e);
        if (!cancelled) {
          setFortune({
            energy: "🌊 안정 기운",
            summary: "오늘은 마음을 가다듬고 차분하게 보내기 좋은 날이에요.",
            mission: "5분간 깊은 호흡을 하며 마음 정리하기",
          });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadTodayData();
    return () => { cancelled = true; };
  }, []);

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth);

  const goToPrevMonth = () => {
    if (currentMonth === 0) { setCurrentYear(currentYear - 1); setCurrentMonth(11); }
    else setCurrentMonth(currentMonth - 1);
    setSelectedDay(null);
  };

  const goToNextMonth = () => {
    if (currentMonth === 11) { setCurrentYear(currentYear + 1); setCurrentMonth(0); }
    else setCurrentMonth(currentMonth + 1);
    setSelectedDay(null);
  };

  const isToday = (day: number) =>
    currentYear === today.getFullYear() &&
    currentMonth === today.getMonth() &&
    day === today.getDate();

  const handleMissionToggle = () => {
    if (!selectedDay) return;
    const updated = toggleMissionComplete(yearMonth, selectedDay);
    setCompletedDates(updated);
  };

  const energyColorMap: Record<string, { text: string; bg: string }> = {
    "🔥 상승 기운": { text: "text-success", bg: "bg-success/10" },
    "🌊 안정 기운": { text: "text-info", bg: "bg-info/10" },
    "⚡ 주의 기운": { text: "text-warning", bg: "bg-warning/10" },
  };

  const completionRate = daysInMonth > 0
    ? Math.round((completedDates.length / today.getDate()) * 100)
    : 0;

  return {
    today,
    currentYear,
    currentMonth,
    selectedDay,
    setSelectedDay,
    fortune,
    weather,
    weatherText,
    loading,
    completedDates,
    daysInMonth,
    firstDay,
    goToPrevMonth,
    goToNextMonth,
    isToday,
    handleMissionToggle,
    energyColorMap,
    completionRate,
  };
}
