import { FileText, FileSpreadsheet, Presentation, File } from "lucide-react";
import mockData from "@/data/mock.json";

const fileIcons = {
  pdf: { icon: FileText, color: "text-red-500" },
  docx: { icon: FileText, color: "text-blue-500" },
  xlsx: { icon: FileSpreadsheet, color: "text-emerald-500" },
  pptx: { icon: Presentation, color: "text-orange-500" },
  txt: { icon: File, color: "text-slate-400" },
};

const relationLabels = {
  VERSION_OF: "이전 버전으로 추정",
  SUPERSEDED_BY: "이 버전으로 대체됨",
  REFERENCES: "기반 자료로 참조",
  SAME_TOPIC: "동일 주제",
  MAPPED_STANDARD: "매핑되는 평가기준 존재",
};

export default function RelatedDocCard({ relation }) {
  const doc = mockData.documents.find((d) => d.id === relation.id);
  if (!doc) return null;

  const { icon: FileIcon, color } = fileIcons[doc.type] || fileIcons.txt;

  return (
    <a
      href={`/documents/${doc.id}`}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-start gap-3 p-3 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
    >
      <FileIcon className={`h-5 w-5 ${color} shrink-0 mt-0.5`} />
      <div className="min-w-0">
        <p className="text-sm font-medium text-slate-900 truncate">{doc.title}</p>
        <p className="text-xs text-slate-500 mt-0.5">
          {relationLabels[relation.relation] || relation.label}
        </p>
      </div>
    </a>
  );
}
