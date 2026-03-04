import { useState, useRef, useEffect } from "react";
import { sendMessage, type GeminiMessage } from "@/lib/gemini";
import { getWeatherTextForAI, SEOUL_GRID } from "@/lib/weather";

export interface Message {
  id: string;
  role: "user" | "ai";
  text: string;
}

const initialMessages: Message[] = [
  {
    id: "1",
    role: "ai",
    text: "안녕하세요! 저는 반야 AI 상담사예요. 오늘의 운세나 고민이 있으시면 편하게 말씀해주세요 ✨",
  },
];

/** 로컬 스토리지에서 에너지 DNA 불러오기 */
const getEnergyDna = (): Record<string, string> => {
  try {
    const saved = localStorage.getItem("banya_energy_dna");
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
};

export function useChatLogic() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [weatherText, setWeatherText] = useState<string>("");
  const scrollRef = useRef<HTMLDivElement>(null);

  // Gemini API 대화 이력 (시스템 프롬프트 제외, user/model 쌍)
  const historyRef = useRef<GeminiMessage[]>([]);

  // 날씨 데이터 사전 로딩
  useEffect(() => {
    getWeatherTextForAI(SEOUL_GRID)
      .then(setWeatherText)
      .catch(() => setWeatherText("날씨 정보 없음"));
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userText = input.trim();
    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      text: userText,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    try {
      const energyDna = getEnergyDna();
      const aiText = await sendMessage(
        userText,
        historyRef.current,
        { energyDna, weather: weatherText },
      );

      // 대화 이력에 추가 (다음 호출 시 context로 전달)
      historyRef.current = [
        ...historyRef.current,
        { role: "user", parts: [{ text: userText }] },
        { role: "model", parts: [{ text: aiText }] },
      ];

      // 이력이 너무 길어지지 않도록 최근 10쌍만 유지
      if (historyRef.current.length > 20) {
        historyRef.current = historyRef.current.slice(-20);
      }

      setMessages((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), role: "ai", text: aiText },
      ]);
    } catch (err) {
      console.error("[Chat] Gemini API 호출 실패:", err);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "ai",
          text: "죄송해요, 일시적으로 응답이 어렵습니다. 잠시 후 다시 시도해주세요. 🙏",
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return {
    messages,
    input,
    setInput,
    isTyping,
    scrollRef,
    handleSend,
    handleKeyDown,
  };
}
