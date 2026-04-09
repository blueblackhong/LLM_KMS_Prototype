import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import FileMetaPanel from "./FileMetaPanel";
import AiInsightPanel from "./AiInsightPanel";
import mockData from "@/data/mock.json";

export default function AnalysisResult({ fileName }) {
  const navigate = useNavigate();
  const mockDoc = mockData.documents[0]; // doc-001 as fake analysis result

  const handleSave = () => {
    localStorage.setItem("newDocUploaded", "true");
    navigate("/");
  };

  return (
    <div className="animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-[350px_1fr] gap-8">
        {/* Left: File meta */}
        <div className="bg-slate-50 rounded-lg p-6 border border-slate-200 h-fit">
          <FileMetaPanel
            fileName={fileName}
            mockDoc={mockDoc}
            categories={mockData.categories}
          />
        </div>

        {/* Right: AI insights */}
        <div>
          <AiInsightPanel mockDoc={mockDoc} />

          {/* Action buttons */}
          <div className="flex items-center justify-end gap-3 mt-8 pt-6 border-t border-slate-200">
            <Button variant="outline" onClick={() => navigate("/")}>
              취소
            </Button>
            <Button
              className="bg-blue-600 hover:bg-blue-700 text-white"
              onClick={handleSave}
            >
              라이브러리에 저장
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
