import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import {
  Briefcase, Heart, Activity, Coins,
  Sunrise, Sun, Moon, Sparkles, HelpCircle,
  Calendar, Target, MessageCircle, Flame,
} from "lucide-react";

export interface Question {
  id: string;
  character: "rato" | "hodam";
  bubble: string;
  title: string;
  options: { id: string; label: string; icon?: React.ElementType }[];
}

export const onboardingQuestions: Question[] = [
  {
    id: "concern",
    character: "rato",
    bubble: "반가워요! 어떤 고민이 가장 크세요?",
    title: "요즘 가장 신경 쓰이는 것은?",
    options: [
      { id: "career", label: "커리어·진로", icon: Briefcase },
      { id: "love", label: "연애·인간관계", icon: Heart },
      { id: "health", label: "건강·컨디션", icon: Activity },
      { id: "money", label: "재물·금전", icon: Coins },
    ],
  },
  {
    id: "birth_time",
    character: "hodam",
    bubble: "태어난 시간을 알면 더 정확해져요!",
    title: "태어난 시간대를 선택해주세요",
    options: [
      { id: "morning", label: "오전 (06-12시)", icon: Sunrise },
      { id: "afternoon", label: "오후 (12-18시)", icon: Sun },
      { id: "evening", label: "저녁 (18-24시)", icon: Moon },
      { id: "dawn", label: "새벽 (00-06시)", icon: Sparkles },
      { id: "unknown", label: "모르겠어요", icon: HelpCircle },
    ],
  },
  {
    id: "goal",
    character: "rato",
    bubble: "좋아요! 마지막으로 하나만 더 물을게요~",
    title: "반야루틴에서 원하는 것은?",
    options: [
      { id: "daily", label: "매일 운세 확인", icon: Calendar },
      { id: "mission", label: "개운 미션 실천", icon: Target },
      { id: "consult", label: "AI 상담 받기", icon: MessageCircle },
      { id: "all", label: "다 해볼래요!", icon: Flame },
    ],
  },
];

export function useOnboardingLogic() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  const currentQ = onboardingQuestions[step];
  const selectedOption = answers[currentQ.id];

  const handleSelect = (optionId: string) => {
    setAnswers((prev) => ({ ...prev, [currentQ.id]: optionId }));
  };

  /** 진단 결과를 Supabase profiles 테이블에 저장 */
  const saveEnergyDna = async () => {
    setSaving(true);
    try {
      // 1. 현재 로그인된 유저 세션 확인
      const { data: { session } } = await supabase.auth.getSession();

      if (!session?.user) {
        // 아직 Auth 미구현 시 → 로컬 스토리지에라도 저장
        localStorage.setItem("banya_energy_dna", JSON.stringify(answers));
        console.log("[Onboarding] Auth 미연결 — 로컬 저장 완료:", answers);
        navigate("/home");
        return;
      }

      // 2. Supabase profiles 테이블에 upsert
      const { error } = await supabase
        .from("profiles")
        .upsert({
          id: session.user.id,
          email: session.user.email,
          energy_dna: answers,
          character_type: "rato", // 기본 캐릭터
        });

      if (error) {
        console.error("[Onboarding] profiles 저장 실패:", error);
        // 실패 시에도 로컬 백업
        localStorage.setItem("banya_energy_dna", JSON.stringify(answers));
      }

      navigate("/home");
    } catch (err) {
      console.error("[Onboarding] 저장 중 오류:", err);
      localStorage.setItem("banya_energy_dna", JSON.stringify(answers));
      navigate("/home");
    } finally {
      setSaving(false);
    }
  };

  const handleNext = () => {
    if (step < onboardingQuestions.length - 1) {
      setStep(step + 1);
    } else {
      saveEnergyDna();
    }
  };

  return {
    step,
    currentQ,
    selectedOption,
    saving,
    handleSelect,
    handleNext,
    totalQuestions: onboardingQuestions.length,
  };
}
