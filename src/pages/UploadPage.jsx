import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import DropZone from "@/components/upload/DropZone";
import AnalyzingStep from "@/components/upload/AnalyzingStep";
import AnalysisResult from "@/components/upload/AnalysisResult";

export default function UploadPage() {
  const navigate = useNavigate();
  const [phase, setPhase] = useState("drop"); // drop | analyzing | result
  const [fileName, setFileName] = useState("");

  const handleFileSelected = (file) => {
    setFileName(file.name);
    setPhase("analyzing");
  };

  const handleAnalysisComplete = useCallback(() => {
    setPhase("result");
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-white border-b border-slate-200 px-6 py-3 sticky top-0 z-30">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-1.5 text-sm text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          라이브러리로 돌아가기
        </button>
      </header>

      <div className="max-w-5xl mx-auto p-6">
        {phase === "drop" && <DropZone onFileSelected={handleFileSelected} />}
        {phase === "analyzing" && (
          <AnalyzingStep onComplete={handleAnalysisComplete} />
        )}
        {phase === "result" && <AnalysisResult fileName={fileName} />}
      </div>
    </div>
  );
}
