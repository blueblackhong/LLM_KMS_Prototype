import { useState } from "react";
import { Search } from "lucide-react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useDocuments } from "@/context/DocumentContext";

export default function AddConceptDialog({ open, onOpenChange, docId }) {
  const { documents, concepts, addConcept } = useDocuments();
  const [search, setSearch] = useState("");
  const [selectedConceptId, setSelectedConceptId] = useState(null);
  const [relevance, setRelevance] = useState(75);

  const doc = documents.find((d) => d.id === docId);
  const existingIds = new Set(doc?.concepts?.map((c) => c.id) || []);

  const candidates = concepts.filter(
    (c) => !existingIds.has(c.id) &&
      (search === "" || c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.aliases?.some((a) => a.toLowerCase().includes(search.toLowerCase())))
  );

  const selected = concepts.find((c) => c.id === selectedConceptId);

  const handleAdd = () => {
    if (!selectedConceptId) return;
    addConcept(docId, selectedConceptId, relevance / 100);
    setSearch("");
    setSelectedConceptId(null);
    setRelevance(75);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>개념 추가</DialogTitle>
          <DialogDescription>문서와 연관된 개념을 선택하고 관련도를 설정하세요.</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="개념 검색..."
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="max-h-40 overflow-y-auto border border-slate-200 rounded-md">
            {candidates.length === 0 ? (
              <p className="text-sm text-slate-400 p-3 text-center">개념 없음</p>
            ) : (
              candidates.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedConceptId(c.id)}
                  className={`w-full px-3 py-2 text-left text-sm transition-colors ${
                    selectedConceptId === c.id
                      ? "bg-blue-50 text-blue-700"
                      : "hover:bg-slate-50 text-slate-700"
                  }`}
                >
                  {c.name}
                </button>
              ))
            )}
          </div>

          {selected && (
            <div className="bg-slate-50 rounded-md p-3 text-sm space-y-2">
              <p className="text-slate-700">{selected.description}</p>
              <div className="flex flex-wrap gap-1">
                {selected.standards_mapped?.map((s) => (
                  <Badge key={s} className="bg-blue-50 text-blue-700 border-transparent text-xs">
                    {s}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-sm text-slate-600">관련도</label>
              <span className="text-sm font-medium text-slate-900">{relevance}%</span>
            </div>
            <input
              type="range"
              min="10"
              max="100"
              value={relevance}
              onChange={(e) => setRelevance(Number(e.target.value))}
              className="w-full accent-blue-600"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>취소</Button>
          <Button
            className="bg-blue-600 hover:bg-blue-700 text-white"
            onClick={handleAdd}
            disabled={!selectedConceptId}
          >
            추가
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
