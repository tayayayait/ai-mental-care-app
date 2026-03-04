import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";

export type AuthMode = "login" | "signup";

export function useAuthLogic() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;

    setLoading(true);
    setError(null);

    try {
      if (mode === "signup") {
        const { error: signUpError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
        });
        if (signUpError) throw signUpError;
        // 회원가입 성공 → 온보딩으로
        navigate("/onboarding");
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (signInError) throw signInError;

        // 로그인 성공 → 프로필 존재 여부 확인
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          const { data: profile } = await supabase
            .from("profiles")
            .select("energy_dna")
            .eq("id", user.id)
            .single();

          if (!profile?.energy_dna) {
            navigate("/onboarding");
          } else {
            navigate("/home");
          }
        }
      }
    } catch (err: any) {
      const msg = err?.message || "알 수 없는 오류가 발생했습니다.";
      if (msg.includes("Invalid login")) {
        setError("이메일 또는 비밀번호가 올바르지 않습니다.");
      } else if (msg.includes("already registered")) {
        setError("이미 가입된 이메일입니다. 로그인해주세요.");
        setMode("login");
      } else if (msg.includes("Password should be at least")) {
        setError("비밀번호는 6자 이상이어야 합니다.");
      } else {
        setError(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setMode(mode === "login" ? "signup" : "login");
    setError(null);
  };

  return {
    mode,
    email,
    setEmail,
    password,
    setPassword,
    loading,
    error,
    handleSubmit,
    toggleMode,
  };
}
