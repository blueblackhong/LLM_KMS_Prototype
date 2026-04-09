import { useNavigate } from "react-router-dom";
import { FileText, FileSpreadsheet, Presentation, File, Trash2, Star, FolderPlus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useDocuments } from "@/context/DocumentContext";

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

export default function MetaPanel({ doc }) {
  const navigate = useNavigate();
  const { togglePriority, collections, addToCollection } = useDocuments();
  const { icon: FileIcon, color } = fileIcons[doc.type] || fileIcons.txt;

  const expiryDate = new Date(doc.uploaded_at);
  expiryDate.setFullYear(expiryDate.getFullYear() + 1);
  const expiryStr = expiryDate.toISOString().split("T")[0];

  const versions = [];
  for (let v = doc.version; v >= 1; v--) versions.push({ version: v, current: v === doc.version });

  const docCollections = collections.filter((c) => c.docIds.includes(doc.id));

  const handleDelete = () => {
    if (window.confirm("이 문서를 삭제하시겠습니까?")) navigate("/");
  };

  return (
    <aside className="w-64 bg-slate-50 border-r border-slate-200 p-6 overflow-y-auto shrink-0">
      <div className="flex items-start gap-3 mb-2">
        <FileIcon className={`h-8 w-8 ${color} shrink-0`} />
        <h2 className="text-base font-medium text-slate-900 break-words leading-snug flex-1">
          {doc.title}
        </h2>
      </div>

      {/* Priority toggle */}
      <button
        onClick={() => togglePriority(doc.id)}
        className="flex items-center gap-1.5 text-sm mb-4 transition-colors"
      >
        <Star className={`h-4 w-4 ${doc.priority ? "fill-amber-400 text-amber-400" : "text-slate-300"}`} />
        <span className={doc.priority ? "text-amber-600" : "text-slate-400"}>
          {doc.priority ? "중요 문서" : "중요 표시"}
        </span>
      </button>

      <Separator className="my-4" />

      <div className="space-y-3 text-sm">
        <div>
          <span className="text-slate-500">업로더</span>
          <p className="text-slate-900">{doc.uploaded_by}</p>
        </div>
        <div>
          <span className="text-slate-500">업로드일</span>
          <p className="text-slate-900">{doc.uploaded_at}</p>
        </div>
        <div>
          <span className="text-slate-500">수정일</span>
          <p className="text-slate-900">{doc.updated_at}</p>
        </div>
      </div>

      <Separator className="my-4" />

      <div className="space-y-3">
        <div>
          <span className="text-sm text-slate-500">태그</span>
          <div className="flex flex-wrap gap-1.5 mt-1">
            {doc.tags?.map((tag) => (
              <Badge key={tag} variant="secondary">{tag}</Badge>
            ))}
          </div>
        </div>

        <div>
          <span className="text-sm text-slate-500">상태</span>
          <div className="mt-1">
            <Badge className={statusStyles[doc.status]}>{doc.status}</Badge>
          </div>
        </div>
      </div>

      <Separator className="my-4" />

      {/* Collections */}
      <div>
        <span className="text-sm text-slate-500">컬렉션</span>
        <div className="mt-1 space-y-1">
          {docCollections.map((c) => (
            <Badge key={c.id} variant="secondary" className="mr-1">{c.name}</Badge>
          ))}
          {/* Add to collection dropdown */}
          <div className="mt-1.5">
            <select
              className="w-full text-xs border border-slate-200 rounded-md px-2 py-1 bg-white text-slate-600"
              value=""
              onChange={(e) => {
                if (e.target.value) addToCollection(e.target.value, doc.id);
                e.target.value = "";
              }}
            >
              <option value="">+ 컬렉션에 추가</option>
              {collections
                .filter((c) => !c.docIds.includes(doc.id))
                .map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
            </select>
          </div>
        </div>
      </div>

      <Separator className="my-4" />

      <div>
        <span className="text-sm text-slate-500">버전 이력</span>
        <div className="mt-1 space-y-1">
          {versions.map((v) => (
            <div key={v.version} className={`text-sm px-2 py-1 rounded ${
              v.current ? "bg-blue-50 text-blue-700 font-medium" : "text-slate-600 hover:bg-slate-100 cursor-pointer"
            }`}>
              v{v.version} {v.current ? "(현재)" : "(아카이브)"}
            </div>
          ))}
        </div>
      </div>

      <Separator className="my-4" />

      <div className="text-sm">
        <span className="text-slate-500">만료일</span>
        <p className="text-slate-900">{expiryStr}</p>
      </div>

      <div className="mt-6">
        <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-700 hover:bg-red-50 w-full justify-start" onClick={handleDelete}>
          <Trash2 className="h-4 w-4 mr-1.5" /> 삭제
        </Button>
      </div>
    </aside>
  );
}
