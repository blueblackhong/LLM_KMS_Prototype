import { FileText } from "lucide-react";

export default function OriginalTab() {
  return (
    <div className="bg-slate-50 border border-dashed border-slate-300 rounded-lg p-12 text-center">
      <FileText className="h-10 w-10 text-slate-300 mx-auto mb-3" />
      <p className="text-slate-400 text-sm">
        원문 뷰어 영역 (프로토타입에서는 생략)
      </p>
    </div>
  );
}
