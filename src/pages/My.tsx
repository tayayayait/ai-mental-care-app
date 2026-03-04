import React from "react";
import { AppLayout } from "@/components/AppLayout";
import { AppBar } from "@/components/AppBar";
import { Button } from "@/components/ui/button";
import { Check, User, Target, Flame, MessageCircle, Star, LogOut, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useMyLogic } from "@/hooks/useMyLogic";

export default function MyPage() {
  const { user, handleSignOut, subscriptionPlans } = useMyLogic();

  return (
    <AppLayout
      showAppBar
      appBar={
        <AppBar 
          title="마이페이지" 
          right={<Sparkles className="w-5 h-5 text-[#FF8A65]" />}
        />
      }
    >
      <div className="min-h-[calc(100vh-120px)] bg-[#F8FAFC] flex flex-col relative overflow-hidden pb-10">
        {/* Background Gradients */}
        <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-[#E0F2F1]/50 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="flex-1 space-y-6 flex flex-col p-6 relative z-10">

          {/* ✨ Profile Card */}
          <div className="glassmorphism-card rounded-3xl p-6 flex flex-col items-center animate-fade-in-up border border-white/60">
            <div className="w-[88px] h-[88px] rounded-full bg-[#E0F2F1] flex items-center justify-center text-[#2C3E50] mb-4 shadow-[0_4px_15px_rgba(224,242,241,0.6)]">
              <User className="w-10 h-10" />
            </div>
            <h2 className="text-h2 font-extrabold text-[#2C3E50] mb-1">
              {user?.email?.split("@")[0] ?? "사용자"}님
            </h2>
            <p className="text-body2 text-[#2C3E50]/60 font-medium bg-white/50 px-3 py-1 rounded-full border border-white/80">
              {user?.email ?? "이메일 정보가 없습니다"}
            </p>
          </div>

          {/* Monthly Report Preview */}
          <div className="animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            <h3 className="text-h3 font-bold text-[#2C3E50] mb-4 px-2">활동 리포트</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "미션 완료", value: "3회", icon: Target, iconColor: "text-[#FF8A65]", bgColor: "bg-[#FF8A65]/10" },
                { label: "연속 기록", value: "3일", icon: Flame, iconColor: "text-red-400", bgColor: "bg-red-400/10" },
                { label: "AI 상담", value: "1회", icon: MessageCircle, iconColor: "text-[#2C3E50]", bgColor: "bg-[#2C3E50]/10" },
                { label: "행운 지수", value: "85", icon: Star, iconColor: "text-yellow-500", fill: true, bgColor: "bg-yellow-500/10" },
              ].map((stat, i) => (
                <div
                  key={stat.label}
                  className="glassmorphism-card border border-white/50 rounded-2xl p-4 flex gap-3 items-center transition-all hover:scale-[1.02]"
                >
                  <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center shrink-0", stat.bgColor)}>
                    <stat.icon className={cn("w-6 h-6", stat.iconColor, stat.fill && "fill-current")} />
                  </div>
                  <div>
                    <p className="text-caption font-semibold text-[#2C3E50]/60 mb-0.5">{stat.label}</p>
                    <p className="text-body1 text-[#2C3E50] font-extrabold tabular-nums leading-none">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Subscription Plans */}
          <div className="animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <h3 className="text-h3 font-bold text-[#2C3E50] mb-4 px-2">멤버십 플랜</h3>
            <div className="flex gap-4 overflow-x-auto pb-6 -mx-6 px-6 snap-x scrollbar-hide">
              {subscriptionPlans.map((plan) => (
                <div
                  key={plan.id}
                  className={cn(
                    "rounded-3xl p-6 min-w-[280px] snap-center transition-all border",
                    plan.popular
                      ? "bg-[#2C3E50] border-[#2C3E50] shadow-[0_10px_30px_rgba(44,62,80,0.15)] transform scale-[1.02]"
                      : "glassmorphism-card border border-white/60 hover:bg-white/70"
                  )}
                >
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={cn(
                        "text-h3 font-extrabold",
                        plan.popular ? "text-white" : "text-[#2C3E50]"
                      )}>{plan.name}</span>
                      {plan.popular && (
                        <span className="text-[10px] bg-[#FF8A65] text-white px-2 py-0.5 rounded-full font-bold tracking-wide uppercase">
                          추천
                        </span>
                      )}
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className={cn(
                        "text-h2 font-black tabular-nums",
                        plan.popular ? "text-[#E0F2F1]" : "text-[#FF8A65]"
                      )}>{plan.price}</span>
                      <span className={cn(
                        "text-caption font-medium",
                        plan.popular ? "text-white/70" : "text-[#2C3E50]/50"
                      )}>{plan.period}</span>
                    </div>
                  </div>

                  <ul className="space-y-2.5 mb-6">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <Check className={cn(
                          "w-4 h-4 mt-0.5 shrink-0",
                          plan.popular ? "text-[#FF8A65]" : "text-[#FF8A65]"
                        )} />
                        <span className={cn(
                          "text-body2 font-medium leading-snug",
                          plan.popular ? "text-white/90" : "text-[#2C3E50]/80"
                        )}>{f}</span>
                      </li>
                    ))}
                  </ul>

                  {plan.popular && (
                    <Button 
                      className="w-full h-12 rounded-pill bg-[#FF8A65] hover:bg-[#FF8A65]/90 text-white font-bold transition-all shadow-md active:scale-95"
                    >
                      지금 시작하기
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1" />

          {/* Logout */}
          <div className="animate-fade-in-up mt-8" style={{ animationDelay: '300ms' }}>
            <Button
              variant="outline"
              className="w-full h-14 rounded-pill border-2 border-[#2C3E50]/10 text-[#2C3E50]/60 font-bold hover:bg-[#2C3E50]/5 hover:text-[#2C3E50]"
              onClick={handleSignOut}
            >
              <LogOut className="w-5 h-5 mr-2" />
              로그아웃
            </Button>
          </div>

        </div>
      </div>
    </AppLayout>
  );
}
