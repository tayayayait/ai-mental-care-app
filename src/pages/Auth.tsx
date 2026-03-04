import React from "react";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sparkles, Mail, Lock } from "lucide-react";
import { useAuthLogic } from "@/hooks/useAuthLogic";

export default function AuthPage() {
  const {
    mode,
    email,
    setEmail,
    password,
    setPassword,
    loading,
    error,
    handleSubmit,
    toggleMode,
  } = useAuthLogic();

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#E0F2F1]/60 rounded-full blur-[100px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#E0F2F1]/40 rounded-full blur-[100px]" />
      
      <div className="w-full max-w-sm relative z-10 animate-fade-in-up">
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto bg-white/50 rounded-3xl flex items-center justify-center mb-4 backdrop-blur-md border border-white/60 shadow-sm">
            <Sparkles className="w-8 h-8 text-[#2C3E50]" />
          </div>
          <h1 className="text-h1 text-[#2C3E50] font-bold mb-2">당신의 마음을 읽는,<br/>AI 타로사</h1>
          <p className="text-body2 text-[#2C3E50]/70">하루 3분, 나를 돌보는 시간</p>
        </div>

        <form onSubmit={handleSubmit} className="glassmorphism rounded-3xl p-6 sm:p-8 space-y-5">
          <div className="text-center mb-2">
            <h2 className="text-h3 font-bold text-[#2C3E50]">{mode === "login" ? "시작하기" : "회원가입"}</h2>
          </div>

          <div className="space-y-1.5">
            <label className="text-caption font-semibold text-[#2C3E50] px-1">이메일</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#2C3E50]/50" />
              <Input
                type="email"
                placeholder="hello@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 h-12 rounded-2xl bg-white/60 border-white/50 md:focus:bg-white transition-all shadow-inner-sm text-[#2C3E50]"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-caption font-semibold text-[#2C3E50] px-1">비밀번호</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#2C3E50]/50" />
              <Input
                type="password"
                placeholder="6자리 이상 입력해주세요"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 h-12 rounded-2xl bg-white/60 border-white/50 md:focus:bg-white transition-all shadow-inner-sm text-[#2C3E50]"
                required
              />
            </div>
          </div>

          {error && (
            <p className="text-caption text-destructive bg-destructive/10 rounded-xl px-4 py-3 mt-2">
              {error}
            </p>
          )}

          <Button 
            type="submit" 
            className="w-full h-12 rounded-pill mt-6 bg-[#FF8A65] hover:bg-[#FF8A65]/90 text-white shadow-[0_0_20px_rgba(255,138,101,0.3)] font-bold text-body1 transition-all"
            disabled={loading}
          >
            {loading ? "처리 중..." : (mode === "login" ? "로그인" : "가입하기")}
          </Button>
          
          <div className="relative my-6 opacity-60">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#2C3E50]/10"></div>
            </div>
            <div className="relative flex justify-center text-[11px] uppercase">
              <span className="bg-[#F8FAFC] px-2 text-[#2C3E50]/50 rounded-full">간편 로그인</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button 
              type="button" 
              onClick={() => { alert('카카오 로그인은 준비중입니다.') }}
              className="h-12 flex items-center justify-center gap-2 rounded-2xl bg-[#FEE500] hover:bg-[#FEE500]/90 text-black font-semibold text-body2 transition-all shadow-sm cursor-pointer"
            >
              카카오
            </button>
            <button 
              type="button" 
              onClick={() => { alert('구글 로그인은 준비중입니다.') }}
              className="h-12 flex items-center justify-center gap-2 rounded-2xl bg-white hover:bg-gray-50 text-black font-semibold text-body2 transition-all shadow-sm border border-gray-100 cursor-pointer"
            >
              구글
            </button>
          </div>
        </form>

        <div className="mt-8 text-center pb-8 border-none">
          <button
            onClick={toggleMode}
            className="text-body2 text-[#2C3E50]/70 hover:text-[#2C3E50] transition-colors font-medium border-none outline-none appearance-none"
          >
            {mode === "login" ? "계정이 없으신가요? 회원가입" : "이미 계정이 있으신가요? 로그인"}
          </button>
        </div>
      </div>
    </div>
  );
}
