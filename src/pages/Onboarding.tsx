import React from "react";
import { useOnboardingLogic } from "@/hooks/useOnboardingLogic";
import { Check } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";

export default function OnboardingPage() {
  const {
    step,
    currentQ,
    selectedOption,
    saving,
    handleSelect,
    handleNext,
    totalQuestions,
  } = useOnboardingLogic();
  const navigate = useNavigate();

  const handleSkip = () => {
    navigate("/home");
  };

  return (
    <AppLayout showTabBar={false}>
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-[#E0F2F1]/50 rounded-full blur-[100px]" />
        
        <div className="flex-1 flex flex-col max-w-md w-full mx-auto p-6 relative z-10">
          
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-end mb-3">
              <span className="text-body2 font-semibold text-[#2C3E50]/60">
                Step {step + 1} of {totalQuestions}
              </span>
              <button 
                onClick={handleSkip}
                className="text-caption font-medium text-[#2C3E50]/50 hover:text-[#2C3E50] transition-colors"
              >
                건너뛰기
              </button>
            </div>
            <div className="h-1.5 bg-[#E0F2F1] rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#FF8A65] rounded-full transition-all duration-500 ease-out"
                style={{ width: `${((step + 1) / totalQuestions) * 100}%` }}
              />
            </div>
          </div>

          {/* Question */}
          <div className="mb-10 animate-fade-in-up" key={`q-${step}`}>
            <h1 className="text-h1 font-bold text-[#2C3E50] leading-snug">
              {currentQ.title}
            </h1>
          </div>

          {/* Options */}
          <div className="space-y-3 flex-1 overflow-y-auto pb-24 scrollbar-hide">
            {currentQ.options.map((option, i) => {
              const isSelected = selectedOption === option.id;
              
              return (
                <button
                  key={option.id}
                  onClick={() => handleSelect(option.id)}
                  className={cn(
                    "w-full p-5 rounded-2xl flex items-center justify-between transition-all duration-300 transform active:scale-95 text-left",
                    isSelected
                      ? "bg-white/90 border-2 border-[#E0F2F1] shadow-[0_0_15px_rgba(224,242,241,1)]"
                      : "glassmorphism-card hover:bg-white/80"
                  )}
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="flex items-center gap-3">
                    {option.icon && <option.icon className={cn("w-5 h-5", isSelected ? "text-[#2C3E50]" : "text-[#2C3E50]/50")} />}
                    <span className={cn(
                      "text-body1 font-medium",
                      isSelected ? "text-[#2C3E50]" : "text-[#2C3E50]/80"
                    )}>
                      {option.label}
                    </span>
                  </div>
                  
                  <div className={cn(
                    "w-6 h-6 rounded-full flex items-center justify-center transition-all",
                    isSelected ? "bg-[#E0F2F1] text-[#2C3E50]" : "border border-[#2C3E50]/20"
                  )}>
                    {isSelected && <Check className="w-4 h-4" />}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Fixed Bottom Action */}
          <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#F8FAFC] via-[#F8FAFC]/90 to-transparent z-20">
            <div className="max-w-md mx-auto">
              <Button
                className="w-full h-14 rounded-pill bg-[#FF8A65] hover:bg-[#FF8A65]/90 text-white font-bold text-h3 shadow-[0_0_20px_rgba(255,138,101,0.3)] transition-all"
                onClick={handleNext}
                disabled={saving || !selectedOption}
              >
                {saving ? "기록 중..." : step === totalQuestions - 1 ? "시작하기" : "다음"}
              </Button>
            </div>
          </div>

        </div>
      </div>
    </AppLayout>
  );
}
