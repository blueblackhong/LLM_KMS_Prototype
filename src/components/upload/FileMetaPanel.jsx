import { FileText, FileSpreadsheet, Presentation, File } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const fileIcons = {
  pdf: { icon: FileText, color: "text-red-500" },
  docx: { icon: FileText, color: "text-blue-500" },
  xlsx: { icon: FileSpreadsheet, color: "text-emerald-500" },
  pptx: { icon: Presentation, color: "text-orange-500" },
  txt: { icon: File, color: "text-slate-400" },
};

function formatSize(kb) {
  if (kb >= 1024) return `${(kb / 1024).toFixed(1)} MB`;
  return `${kb} KB`;
}

function formatTokens(n) {
  return n.toLocaleString();
}

export default function FileMetaPanel({ fileName, mockDoc, categories }) {
  const ext = fileName.split(".").pop()?.toLowerCase() || "txt";
  const { icon: FileIcon, color } = fileIcons[ext] || fileIcons.txt;

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-3">
        <FileIcon className={`h-8 w-8 ${color} shrink-0`} />
        <div className="min-w-0">
          <p className="text-base font-medium text-slate-900 break-words">
            {fileName}
          </p>
        </div>
      </div>

      <Separator />

      <div className="space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-slate-500">크기</span>
          <span className="text-slate-900">{formatSize(mockDoc.size_kb)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">추정 토큰</span>
          <span className="text-slate-900">{formatTokens(mockDoc.tokens)}</span>
        </div>
      </div>

      <Separator />

      <div>
        <label className="text-sm text-slate-500 mb-1.5 block">카테고리</label>
        <select className="w-full text-sm border border-slate-200 rounded-md px-3 py-1.5 bg-white text-slate-900">
          {categories.map((cat) => (
            <optgroup key={cat.id} label={cat.name}>
              {cat.children?.map((child) => (
                <option
                  key={child.id}
                  value={child.id}
                  selected={child.id === mockDoc.category_id}
                >
                  {child.name}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>

      <div>
        <label className="text-sm text-slate-500 mb-1.5 block">태그</label>
        <div className="flex flex-wrap gap-1.5">
          {mockDoc.tags?.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag} <span className="ml-1 cursor-pointer">×</span>
            </Badge>
          ))}
          <button className="text-xs text-blue-600 hover:text-blue-700">
            + 추가
          </button>
        </div>
      </div>
    </div>
  );
}
