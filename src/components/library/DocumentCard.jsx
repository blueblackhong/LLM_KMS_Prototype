import { useNavigate } from "react-router-dom";
import { FileText, FileSpreadsheet, Presentation, File, Link2, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const fileIcons = {
  pdf: { icon: FileText, color: "text-red-500" },
  docx: { icon: FileText, color: "text-blue-500" },
  xlsx: { icon: FileSpreadsheet, color: "text-emerald-500" },
  pptx: { icon: Presentation, color: "text-orange-500" },
  txt: { icon: File, color: "text-slate-400" },
};

const statusStyles = {
  Active: "bg-emerald-50 text-emerald-700",
  Archived: "bg-slate-100 text-slate-600",
  Expired: "bg-amber-50 text-amber-700",
};

export default function DocumentCard({ doc }) {
  const navigate = useNavigate();
  const { icon: FileIcon, color } = fileIcons[doc.type] || fileIcons.txt;

  const relatedCount = doc.related_documents?.length || 0;
  const standardNames = doc.standards?.map((s) => s.name).filter((v, i, a) => a.indexOf(v) === i);
  const hasOntologyHint = relatedCount > 0 || standardNames?.length > 0;

  const handleDragStart = (e) => {
    e.dataTransfer.setData("text/plain", doc.id);
    e.dataTransfer.effectAllowed = "move";
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onClick={() => navigate(`/documents/${doc.id}`)}
      className="bg-white border border-slate-200 rounded-lg p-4 hover:shadow-md hover:-translate-y-0.5 hover:border-slate-300 transition-all duration-200 cursor-pointer flex flex-col"
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <FileIcon className={`h-5 w-5 ${color} shrink-0`} />
          {doc.priority && <Star className="h-4 w-4 fill-amber-400 text-amber-400" />}
        </div>
        <Badge className={statusStyles[doc.status]}>{doc.status}</Badge>
      </div>

      <h3 className="text-base font-medium text-slate-900 line-clamp-2 mb-1.5">{doc.title}</h3>
      <p className="text-sm text-slate-600 line-clamp-3 mb-3 flex-1">{doc.summary}</p>

      {hasOntologyHint && (
        <div className="flex items-center gap-1.5 mb-3 text-xs text-blue-600">
          <Link2 className="h-3 w-3" />
          <span>
            {relatedCount > 0 && `${relatedCount} 연관 문서`}
            {relatedCount > 0 && standardNames?.length > 0 && " · "}
            {standardNames?.length > 0 && `${standardNames.join("·")} 매핑됨`}
          </span>
        </div>
      )}

      <div className="flex items-center justify-between mt-auto">
        <div className="flex flex-wrap gap-1">
          {doc.tags?.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
          ))}
          {doc.tags?.length > 3 && <span className="text-xs text-slate-400">+{doc.tags.length - 3}</span>}
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400 shrink-0 ml-2">
          <span>v{doc.version}</span>
          <span>{doc.uploaded_at}</span>
        </div>
      </div>
    </div>
  );
}
