import React from "react";
import {
  ChevronLeft, ChevronRight, Sparkles, Check, Loader2,
  Cloud, Droplets, Wind, Thermometer, Sun, CloudRain,
  CloudSnow, CloudFog, Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { AppLayout } from "@/components/AppLayout";
import { AppBar } from "@/components/AppBar";
import { CharacterBubble } from "@/components/CharacterBubble";
import { useCalendarLogic } from "@/hooks/useCalendarLogic";

const DAYS = ["일", "월", "화", "수", "목", "금", "토"];

/** 하늘상태에 따른 아이콘 */
const SkyIcon = ({ sky }: { sky?: string }) => {
  if (!sky) return <Cloud className="w-5 h-5" />;
  if (sky.includes("비") || sky.includes("소나기")) return <CloudRain className="w-5 h-5" />;
  if (sky.includes("눈")) return <CloudSnow className="w-5 h-5" />;
  if (sky.includes("흐림")) return <Cloud className="w-5 h-5" />;
  if (sky.includes("구름")) return <CloudFog className="w-5 h-5" />;
  return <Sun className="w-5 h-5" />;
};

export default function CalendarPage() {
  const {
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
  } = useCalendarLogic();

  return (
    <AppLayout
      showAppBar
      appBar={
        <AppBar
          title="기세 캘린더"
          right={<Sparkles className="w-5 h-5 text-[#FF8A65]" />}
        />
      }
    >
      <div className="min-h-[calc(100vh-120px)] bg-[#F8FAFC] flex flex-col relative overflow-hidden pb-10">
        {/* Background Gradients */}
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-[#E0F2F1]/40 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="flex-1 space-y-5 p-6 relative z-10">

          {/* ✨ 오늘의 기운 상태 카드 */}
          <div className="glassmorphism-card rounded-3xl p-6 transition-all animate-fade-in-up">
            {loading ? (
              <div className="flex flex-col items-center gap-3 py-6">
                <div className="relative">
                  <Loader2 className="w-10 h-10 animate-spin text-[#FF8A65]" />
                  <Sparkles className="w-4 h-4 text-[#FF8A65] absolute -top-1 -right-1 animate-pulse" />
                </div>
                <div className="text-center mt-2">
                  <p className="text-body1 font-bold text-[#2C3E50] mb-1">오늘의 기운을 분석하고 있어요</p>
                  <p className="text-caption text-[#2C3E50]/60">초기진단 + 날씨 + AI 데이터를 결합 중...</p>
                </div>
              </div>
            ) : fortune ? (
              <>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className={cn("px-4 py-1.5 rounded-full text-body2 font-bold shadow-sm", 
                      energyColorMap[fortune.energy]?.text ? "text-[#2C3E50] bg-[#E0F2F1]" : "text-[#2C3E50] bg-[#E0F2F1]")}>
                      {fortune.energy}
                    </div>
                  </div>
                  <span className="text-caption font-medium text-[#2C3E50]/50">
                    {today.getMonth() + 1}월 {today.getDate()}일
                  </span>
                </div>

                <p className="text-body1 text-[#2C3E50] leading-relaxed mb-6 font-medium">
                  {fortune.summary}
                </p>

                {/* 날씨 뱃지 */}
                {weather && (
                  <div className="flex flex-wrap gap-2 mb-5">
                    <div className="flex items-center gap-1.5 bg-white/60 rounded-full px-3 py-1.5 border border-white/50 shadow-sm">
                      <SkyIcon sky={weather.sky} />
                      <span className="text-caption font-medium text-[#2C3E50]">{weather.sky || "정보 없음"}</span>
                    </div>
                    {weather.temperature && (
                      <div className="flex items-center gap-1 bg-white/60 rounded-full px-3 py-1.5 border border-white/50 shadow-sm">
                        <Thermometer className="w-3.5 h-3.5 text-[#FF8A65]" />
                        <span className="text-caption font-medium text-[#2C3E50]">{weather.temperature}°C</span>
                      </div>
                    )}
                    {weather.humidity && (
                      <div className="flex items-center gap-1 bg-white/60 rounded-full px-3 py-1.5 border border-white/50 shadow-sm">
                        <Droplets className="w-3.5 h-3.5 text-blue-400" />
                        <span className="text-caption font-medium text-[#2C3E50]">{weather.humidity}%</span>
                      </div>
                    )}
                    {weather.windSpeed && (
                      <div className="flex items-center gap-1 bg-white/60 rounded-full px-3 py-1.5 border border-white/50 shadow-sm">
                        <Wind className="w-3.5 h-3.5 text-[#2C3E50]/60" />
                        <span className="text-caption font-medium text-[#2C3E50]">{weather.windSpeed}m/s</span>
                      </div>
                    )}
                  </div>
                )}

                <div className="bg-white/60 rounded-2xl p-4 border border-white/40 shadow-inner-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <Zap className="w-4 h-4 text-[#FF8A65]" />
                    <p className="text-body2 font-bold text-[#FF8A65]">오늘의 개운 미션</p>
                  </div>
                  <p className="text-body2 text-[#2C3E50] font-medium">{fortune.mission}</p>
                </div>

                <div className="flex items-center gap-2 mt-4 opacity-70">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[10px] bg-black/5 text-[#2C3E50] px-2 py-0.5 rounded-md font-medium border border-black/5">초기진단</span>
                    <span className="text-[10px] text-[#2C3E50]">+</span>
                    <span className="text-[10px] bg-black/5 text-[#2C3E50] px-2 py-0.5 rounded-md font-medium border border-black/5">기상청 API</span>
                    <span className="text-[10px] text-[#2C3E50]">+</span>
                    <span className="text-[10px] bg-black/5 text-[#2C3E50] px-2 py-0.5 rounded-md font-medium border border-black/5">Gemini AI</span>
                  </div>
                </div>
              </>
            ) : null}
          </div>

          {/* 달성률 바 */}
          <div className="glassmorphism-card rounded-2xl p-4 flex items-center gap-4 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            <div className="flex-1">
              <div className="flex justify-between mb-2">
                <span className="text-caption font-bold text-[#2C3E50]">이번 달 미션 달성률</span>
                <span className="text-caption font-bold text-[#FF8A65] tabular-nums">{completionRate}%</span>
              </div>
              <div className="h-2.5 bg-[#2C3E50]/5 rounded-full overflow-hidden shadow-inner-sm">
                <div
                  className="h-full bg-gradient-to-r from-[#FF8A65] to-[#FF8A65]/80 rounded-full transition-all duration-700 ease-out relative"
                  style={{ width: `${Math.min(completionRate, 100)}%` }}
                >
                  <div className="absolute inset-0 bg-white/20" />
                </div>
              </div>
            </div>
            <div className="text-caption font-medium text-[#2C3E50]/60 tabular-nums bg-white/50 px-2.5 py-1 rounded-lg border border-white/60">
              {completedDates.length}/{today.getDate()}일
            </div>
          </div>

          {/* 캘린더 */}
          <div className="glassmorphism-card rounded-3xl p-5 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <div className="flex items-center justify-between mb-5 px-1">
              <button onClick={goToPrevMonth} aria-label="이전 달" className="p-2.5 rounded-xl hover:bg-white/60 transition-all min-w-[44px] min-h-[44px] flex items-center justify-center border border-transparent hover:border-white/50 active:scale-95">
                <ChevronLeft className="w-5 h-5 text-[#2C3E50]/70" />
              </button>
              <h2 className="text-h2 font-extrabold text-[#2C3E50]">
                {currentYear}년 {currentMonth + 1}월
              </h2>
              <button onClick={goToNextMonth} aria-label="다음 달" className="p-2.5 rounded-xl hover:bg-white/60 transition-all min-w-[44px] min-h-[44px] flex items-center justify-center border border-transparent hover:border-white/50 active:scale-95">
                <ChevronRight className="w-5 h-5 text-[#2C3E50]/70" />
              </button>
            </div>

            <div className="grid grid-cols-7 gap-1 mb-2">
              {DAYS.map((day, i) => (
                <div
                  key={day}
                  className={cn(
                    "text-[11px] text-center pb-2 font-bold",
                    i === 0 ? "text-[#FF8A65]" : i === 6 ? "text-[#E0F2F1] brightness-75" : "text-[#2C3E50]/50"
                  )}
                >
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: firstDay }).map((_, i) => (
                <div key={`empty-${i}`} className="aspect-square" />
              ))}

              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const selected = selectedDay === day;
                const todayMark = isToday(day);
                const completed = completedDates.includes(day);

                return (
                  <button
                    key={day}
                    onClick={() => setSelectedDay(day)}
                    className={cn(
                      "relative aspect-square w-full flex items-center justify-center rounded-2xl transition-all duration-300 font-medium text-body2 border",
                      selected
                        ? "bg-[#2C3E50] text-white border-[#2C3E50] shadow-md scale-[1.05] z-10"
                        : todayMark
                        ? "bg-[#FF8A65]/10 text-[#FF8A65] border-[#FF8A65]/30 font-bold hover:bg-[#FF8A65]/20"
                        : "text-[#2C3E50] border-transparent hover:bg-white/60 hover:border-white/80 active:scale-95",
                      completed && !selected && !todayMark && "bg-[#E0F2F1]/30 border-[#E0F2F1]/50"
                    )}
                  >
                    <span className="relative z-10">{day}</span>
                    {completed && (
                      <div className={cn(
                        "absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full transition-colors",
                        selected ? "bg-[#E0F2F1]" : "bg-[#FF8A65]"
                      )} />
                    )}
                    {todayMark && !selected && (
                      <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-[#FF8A65] rounded-full" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 액션 영역 */}
          {selectedDay && isToday(selectedDay) && fortune && !loading && (
            <div className="animate-fade-in-up" style={{ animationDelay: '300ms' }}>
              <div className="mb-4">
                <CharacterBubble
                  character="rato"
                  message="아래 미션을 완료하면 스탬프가 찍혀요! 💪"
                />
              </div>
              <button
                onClick={handleMissionToggle}
                className={cn(
                  "w-full h-14 rounded-pill font-bold shadow-[0_0_20px_rgba(255,138,101,0.2)] transition-all flex items-center justify-center gap-2 active:scale-[0.98]",
                  completedDates.includes(selectedDay)
                    ? "bg-[#E0F2F1] text-[#2C3E50]"
                    : "bg-[#FF8A65] text-white hover:bg-[#FF8A65]/90"
                )}
              >
                {completedDates.includes(selectedDay) ? (
                  <>
                    <Check className="w-5 h-5" /> 오늘 미션 완료! 🎉
                  </>
                ) : (
                  "미션 완료하기 ✨"
                )}
              </button>
            </div>
          )}

          {selectedDay && !isToday(selectedDay) && (
            <div className="glassmorphism-card rounded-2xl p-4 text-center animate-fade-in-up border border-white/50" style={{ animationDelay: '300ms' }}>
              <p className="text-body2 font-medium text-[#2C3E50]/70">
                <span className="font-bold text-[#2C3E50] mr-1">{currentMonth + 1}월 {selectedDay}일</span> 
                {completedDates.includes(selectedDay)
                  ? "— 미션 달성 완료 ✅"
                  : "— 기운 분석은 오늘 날짜에서만 가능해요"}
              </p>
            </div>
          )}

        </div>
      </div>
    </AppLayout>
  );
}
