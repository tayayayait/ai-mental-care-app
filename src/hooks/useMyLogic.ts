import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";

export const subscriptionPlans = [
  {
    id: "free",
    name: "무료",
    price: "₩0",
    period: "",
    features: ["일일 운세 확인", "기본 캘린더", "AI 상담 3회/월"],
    popular: false,
  },
  {
    id: "premium",
    name: "프리미엄",
    price: "₩4,900",
    period: "/월",
    features: ["무제한 AI 상담", "맞춤 개운 미션", "월간 리포트"],
    popular: true,
  },
  {
    id: "annual",
    name: "연간 프리미엄",
    price: "₩39,000",
    period: "/년",
    features: ["프리미엄 전체 기능", "2개월 무료", "우선 상담 응답"],
    popular: false,
  },
];

export function useMyLogic() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate("/auth");
  };

  return {
    user,
    handleSignOut,
    subscriptionPlans,
  };
}
