import { useState } from "react";
import { Search, FileText, FileSpreadsheet, Presentation, File } from "lucide-react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDocuments } from "@/context/DocumentContext";

const RELATION_TYPES = [
  { value: "REFERENCES", label: "기반 자료로 참조" },
  { value: "SAME_TOPIC", label: "동일 주제" },
  { value: "VERSION_OF", label: "이전 버전" },
  { value: "SUPERSEDED_BY", label: "이 버전으로 대체됨" },
  { value: "MAPPED_STANDARD", label: "매핑된 표준" },
];

const fileIcons = {
  pdf: { icon: FileText, color: "text-red-500" },
  docx: { icon: FileText, color: "text-blue-500" },
  xlsx: { icon: FileSpreadsheet, color: "text-emerald-500" },
  pptx: { icon: Presentation, color: "text-orange-500" },
  txt: { icon: File, color: "text-slate-400" },
};

export default function AddRelationDialog({ open, onOpenChange, docId }) {
  const { documents, addRelation } = useDocuments();
  const [search, setSearch] = useState("");
  const [selectedDocId, setSelectedDocId] = useState(null);
  const [relationType, setRelationType] = useState("REFERENCES");

  const doc = documents.find((d) => d.id === docId);
  const existingIds = new Set(doc?.related_documents?.map((r) => r.id) || []);

  const candidates = documents.filter(
    (d) => d.id !== docId && !existingIds.has(d.id) &&
      (search === "" || d.title.toLowerCase().includes(search.toLowerCase()))
  );

  const handleAdd = () => {
    if (!selectedDocId) return;
    addRelation(docId, selectedDocId, relationType);
    setSearch("");
    setSelectedDocId(null);
    setRelationType("REFERENCES");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>관계 문서 추가</DialogTitle>
          <DialogDescription>연결할 문서를 선택하고 관계 유형을 지정하세요.</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="문서 검색..."
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="max-h-48 overflow-y-auto border border-slate-200 rounded-md">
            {candidates.length === 0 ? (
              <p className="text-sm text-slate-400 p-3 text-center">문서 없음</p>
            ) : (
              candidates.map((d) => {
                const { icon: FIcon, color } = fileIcons[d.type] || fileIcons.txt;
                return (
                  <button
                    key={d.id}
                    onClick={() => setSelectedDocId(d.id)}
                    className={`w-full flex items-center gap-2 px-3 py-2 text-left text-sm transition-colors ${
                      selectedDocId === d.id
                        ? "bg-blue-50 text-blue-700"
                        : "hover:bg-slate-50 text-slate-700"
                    }`}
                  >
                    <FIcon className={`h-4 w-4 ${color} shrink-0`} />
                    <span className="truncate">{d.title}</span>
                  </button>
                );
              })
            )}
          </div>

          <div>
            <label className="text-sm text-slate-600 mb-1 block">관계 유형</label>
            <select
              className="w-full text-sm border border-slate-200 rounded-md px-3 py-2 bg-white"
              value={relationType}
              onChange={(e) => setRelationType(e.target.value)}
            >
              {RELATION_TYPES.map((r) => (
                <option key={r.value} value={r.value}>{r.label}</option>
              ))}
            </select>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>취소</Button>
          <Button
            className="bg-blue-600 hover:bg-blue-700 text-white"
            onClick={handleAdd}
            disabled={!selectedDocId}
          >
            추가
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
