import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";

const steps = [
  { icon: "📄", text: "파일 읽는 중..." },
  { icon: "🔍", text: "내용 분석 중..." },
  { icon: "🧠", text: "개념 추출 중..." },
  { icon: "🔗", text: "기존 지식과 연결 중..." },
  { icon: "✨", text: "완료!" },
];

export default function AnalyzingStep({ onComplete }) {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (currentStep < steps.length - 1) {
      const timer = setTimeout(() => setCurrentStep((s) => s + 1), 500);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(onComplete, 500);
      return () => clearTimeout(timer);
    }
  }, [currentStep, onComplete]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
      <Loader2 className={`h-10 w-10 text-blue-600 ${currentStep < steps.length - 1 ? "animate-spin" : ""}`} />

      <div className="flex flex-col items-center gap-3">
        {steps.map((step, i) => (
          <div
            key={i}
            className={`flex items-center gap-2 text-base transition-opacity duration-300 ${
              i <= currentStep ? "opacity-100" : "opacity-0"
            } ${i === currentStep ? "text-slate-900 font-medium" : "text-slate-400"}`}
          >
            <span>{step.icon}</span>
            <span>{step.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
