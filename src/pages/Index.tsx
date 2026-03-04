import React from "react";
import { AppLayout } from "@/components/AppLayout";
import { AppBar } from "@/components/AppBar";
import { CharacterBubble } from "@/components/CharacterBubble";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Sparkles, TrendingUp, Star, Calendar, MessageCircle, Check, Loader2 } from "lucide-react";
import { useIndexLogic } from "@/hooks/useIndexLogic";
import { cn } from "@/lib/utils";

export default function Index() {
  const navigate = useNavigate();
  const {
    fortune,
    loading,
    weeklyStatus,
    hasCompletedOnboarding,
    energyColorMap,
  } = useIndexLogic();

  return (
    <AppLayout
      showAppBar
      appBar={
        <AppBar
          title="반야루틴"
          right={<Sparkles className="w-5 h-5 text-[#FF8A65]" />}
        />
      }
    >
      <div className="min-h-[calc(100vh-120px)] bg-[#F8FAFC] flex flex-col relative overflow-hidden pb-10">
        {/* Background Gradients */}
        <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-[#E0F2F1]/40 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-10 left-[-10%] w-[50%] h-[50%] bg-[#E0F2F1]/30 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="flex-1 space-y-5 p-6 relative z-10">
          {/* Greeting */}
          {hasCompletedOnboarding && (
            <div className="animate-fade-in-up">
              <CharacterBubble
                character="rato"
                message="좋은 하루에요! 오늘의 기운을 확인해보세요 ✨"
              />
            </div>
          )}



          {/* Today's Fortune Card */}
          <div 
            className="glassmorphism-card rounded-3xl p-6 transition-all animate-fade-in-up hover:shadow-[0_8px_30px_rgba(44,62,80,0.08)]"
            style={{ animationDelay: '200ms' }}
          >
            {loading ? (
              <div className="flex flex-col items-center gap-3 py-6">
                <Loader2 className="w-8 h-8 animate-spin text-[#FF8A65]" />
                <p className="text-body2 text-[#2C3E50]/70 font-medium tracking-tight">오늘의 기운을 분석하고 있어요...</p>
              </div>
            ) : fortune ? (
              <>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-full bg-[#E0F2F1] flex items-center justify-center">
                    <TrendingUp className="w-4 h-4 text-[#2C3E50]" />
                  </div>
                  <span className={cn("text-h3 font-bold", energyColorMap[fortune.energy] || "text-[#2C3E50]")}>
                    {fortune.energy}
                  </span>
                </div>
                <p className="text-body1 text-[#2C3E50]/90 leading-relaxed mb-6 font-medium">
                  {fortune.summary}
                </p>

                <div className="bg-white/60 rounded-2xl p-4 border border-white/40 shadow-inner-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-4 h-4 text-[#FF8A65]" />
                    <p className="text-body2 font-bold text-[#FF8A65]">오늘의 개운 미션</p>
                  </div>
                  <p className="text-body2 text-[#2C3E50]">{fortune.mission}</p>
                </div>
              </>
            ) : null}
          </div>

          {/* Quick Actions */}
          <div 
            className="grid grid-cols-2 gap-4 animate-fade-in-up"
            style={{ animationDelay: '300ms' }}
          >
            <button
              onClick={() => navigate("/calendar")}
              className="glassmorphism-card rounded-3xl p-5 flex flex-col items-center text-center transition-all hover:bg-white/80 hover:scale-[1.02] active:scale-95 border border-white/50"
            >
              <div className="w-12 h-12 rounded-full bg-[#E0F2F1] flex items-center justify-center mb-3 shadow-[0_4px_10px_rgba(224,242,241,0.5)]">
                <Calendar className="w-6 h-6 text-[#2C3E50]" />
              </div>
              <p className="text-body1 font-bold text-[#2C3E50]">기세 캘린더</p>
              <p className="text-caption text-[#2C3E50]/60 mt-1">월간 기운 보기</p>
            </button>
            <button
              onClick={() => navigate("/chat")}
              className="glassmorphism-card rounded-3xl p-5 flex flex-col items-center text-center transition-all hover:bg-white/80 hover:scale-[1.02] active:scale-95 border border-white/50"
            >
              <div className="w-12 h-12 rounded-full bg-[#E0F2F1] flex items-center justify-center mb-3 shadow-[0_4px_10px_rgba(224,242,241,0.5)]">
                <MessageCircle className="w-6 h-6 text-[#2C3E50]" />
              </div>
              <p className="text-body1 font-bold text-[#2C3E50]">AI 상담</p>
              <p className="text-caption text-[#2C3E50]/60 mt-1">고민 상담받기</p>
            </button>
          </div>

          {/* Weekly Summary */}
          <div 
            className="glassmorphism-card rounded-3xl p-5 border border-white/50 animate-fade-in-up"
            style={{ animationDelay: '400ms' }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Star className="w-5 h-5 text-[#FF8A65]" />
              <h3 className="text-h3 font-bold text-[#2C3E50]">이번 주 요약</h3>
            </div>
            <div className="flex justify-between items-center px-1">
              {["일", "월", "화", "수", "목", "금", "토"].map((day, i) => {
                const isToday = i === new Date().getDay();
                const completed = weeklyStatus[i];

                return (
                  <div key={day} className="flex flex-col items-center gap-2">
                    <span className={cn(
                      "text-caption font-medium",
                      isToday ? "text-[#FF8A65]" : "text-[#2C3E50]/50"
                    )}>{day}</span>
                    <div
                      className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center text-body2 transition-all duration-300",
                        completed
                          ? "bg-[#E0F2F1] text-[#2C3E50] font-bold shadow-sm"
                          : isToday
                          ? "bg-[#FF8A65] text-white font-bold shadow-[0_4px_10px_rgba(255,138,101,0.3)]"
                          : "bg-white/40 text-[#2C3E50]/40 border border-white/50"
                      )}
                    >
                      {completed ? <Check className="w-4 h-4" /> : isToday ? "今" : "·"}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </AppLayout>
  );
}
