import React from "react";
import { Send, Loader2, Sparkles, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import { AppLayout } from "@/components/AppLayout";
import { AppBar } from "@/components/AppBar";
import { useChatLogic } from "@/hooks/useChatLogic";

export default function ChatPage() {
  const {
    messages,
    input,
    setInput,
    isTyping,
    scrollRef,
    handleSend,
    handleKeyDown,
  } = useChatLogic();

  return (
    <AppLayout
      showAppBar
      appBar={
        <AppBar 
          title="AI 상담" 
          right={<Sparkles className="w-5 h-5 text-[#FF8A65]" />}
        />
      }
    >
      <div className="flex flex-col h-[calc(100vh-120px)] bg-[#F8FAFC] relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-[#E0F2F1]/50 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#FF8A65]/10 rounded-full blur-[100px] pointer-events-none" />

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto pt-6 pb-4 px-4 space-y-5 relative z-10 scrollbar-hide">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "flex w-full animate-fade-in-up",
                msg.role === "user" ? "justify-end" : "justify-start"
              )}
            >
              <div
                className={cn(
                  "max-w-[85%] px-5 py-3.5 shadow-sm relative",
                  msg.role === "user"
                    ? "bg-[#2C3E50] text-white rounded-2xl rounded-tr-sm"
                    : "glassmorphism-card border border-white/60 text-[#2C3E50] rounded-2xl rounded-tl-sm"
                )}
              >
                <p className="text-body1 leading-relaxed whitespace-pre-wrap font-medium">{msg.text}</p>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start animate-fade-in-up">
              <div className="glassmorphism-card border border-white/60 rounded-2xl rounded-tl-sm px-5 py-4 flex gap-2.5 items-center shadow-sm">
                <div className="flex space-x-1.5">
                  <div className="w-2 h-2 rounded-full bg-[#FF8A65] animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 rounded-full bg-[#FF8A65] animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 rounded-full bg-[#FF8A65] animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
                <span className="text-caption font-bold text-[#2C3E50]/70 ml-1">반야가 생각 중이에요...</span>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="pt-2 pb-6 px-4 bg-gradient-to-t from-[#F8FAFC] via-[#F8FAFC] to-transparent relative z-20">
          {/* Disclaimer */}
          <div className="flex items-center justify-center gap-1.5 mb-3 opacity-60">
            <ShieldAlert className="w-3.5 h-3.5 text-[#2C3E50]" />
            <p className="text-[11px] font-medium text-[#2C3E50]">
              AI 상담은 참고용이며, 전문 상담을 대체하지 않습니다.
            </p>
          </div>

          {/* Input Box */}
          <div className="flex items-end gap-2.5">
            <div className="flex-1 glassmorphism-card border border-white/80 rounded-3xl px-5 py-3.5 shadow-[0_8px_30px_rgba(44,62,80,0.06)] transition-all focus-within:border-[#2C3E50]/20 focus-within:shadow-[0_8px_30px_rgba(44,62,80,0.12)] focus-within:bg-white/90">
              <label htmlFor="chat-input" className="sr-only">메시지 입력</label>
              <textarea
                id="chat-input"
                name="chat-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="오늘 하루 어땠나요? 편하게 이야기해 주세요."
                rows={1}
                className="w-full bg-transparent text-body1 font-medium text-[#2C3E50] resize-none outline-none placeholder:text-[#2C3E50]/40 scrollbar-hide"
                style={{ maxHeight: 120, minHeight: 24 }}
              />
            </div>
            <button
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              aria-label="메시지 보내기"
              className={cn(
                "flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 active:scale-95 shadow-md",
                input.trim() && !isTyping
                  ? "bg-[#FF8A65] text-white hover:bg-[#FF8A65]/90 hover:shadow-lg hover:-translate-y-0.5"
                  : "bg-white/60 text-[#2C3E50]/30 border border-white/50"
              )}
            >
              <Send className={cn("w-5 h-5 ml-0.5", input.trim() && !isTyping ? "animate-pulse" : "")} />
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
