import { useState, useRef } from "react";
import { Upload, FileUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DropZone({ onFileSelected }) {
  const [isDragOver, setIsDragOver] = useState(false);
  const inputRef = useRef(null);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) onFileSelected(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => setIsDragOver(false);

  const handleInputChange = (e) => {
    const file = e.target.files[0];
    if (file) onFileSelected(file);
  };

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`w-full max-w-lg border-2 border-dashed rounded-xl p-16 text-center transition-colors ${
          isDragOver
            ? "border-blue-400 bg-blue-50"
            : "border-slate-300 hover:border-slate-400"
        }`}
      >
        <div className="flex flex-col items-center gap-4">
          {isDragOver ? (
            <FileUp className="h-12 w-12 text-blue-500 animate-bounce" />
          ) : (
            <Upload className="h-12 w-12 text-slate-400" />
          )}

          <div>
            <p className="text-lg font-medium text-slate-700">
              파일을 여기에 드롭하거나
            </p>
            <Button
              variant="outline"
              className="mt-3"
              onClick={() => inputRef.current?.click()}
            >
              파일 선택
            </Button>
            <input
              ref={inputRef}
              type="file"
              accept=".pdf,.docx,.xlsx,.pptx,.txt"
              className="hidden"
              onChange={handleInputChange}
            />
          </div>

          <p className="text-xs text-slate-400">
            PDF, DOCX, XLSX, PPTX, TXT 지원 · 최대 50MB
          </p>
        </div>
      </div>
    </div>
  );
}
