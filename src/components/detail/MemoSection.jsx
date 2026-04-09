import { useState } from "react";
import { PenLine, Save, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useDocuments } from "@/context/DocumentContext";

export default function MemoSection({ docId }) {
  const { getDocument, saveMemo } = useDocuments();
  const doc = getDocument(docId);
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState("");

  const handleStartEdit = () => {
    setText(doc.memo?.text || "");
    setEditing(true);
  };

  const handleSave = () => {
    saveMemo(docId, text.trim());
    setEditing(false);
  };

  const handleCancel = () => {
    setEditing(false);
    setText("");
  };

  return (
    <div>
      <Separator className="my-6" />
      <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900 mb-3">
        📝 메모
      </h3>

      {editing ? (
        <div className="space-y-3">
          <textarea
            className="w-full min-h-[120px] text-sm border border-slate-200 rounded-md px-3 py-2 resize-y focus:outline-none focus:ring-1 focus:ring-blue-500"
            placeholder="이 문서에 대한 메모를 작성하세요..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            autoFocus
          />
          <div className="flex items-center gap-2">
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white" onClick={handleSave}>
              <Save className="h-3.5 w-3.5 mr-1" />
              저장
            </Button>
            <Button size="sm" variant="outline" onClick={handleCancel}>
              <X className="h-3.5 w-3.5 mr-1" />
              취소
            </Button>
          </div>
        </div>
      ) : doc.memo ? (
        <div className="bg-amber-50 border border-amber-200 rounded-md p-3">
          <p className="text-sm text-slate-700 whitespace-pre-wrap">{doc.memo.text}</p>
          <div className="flex items-center justify-between mt-2">
            <span className="text-xs text-slate-400">
              {doc.memo.created_by} · {doc.memo.updated_at}
            </span>
            <button
              onClick={handleStartEdit}
              className="text-xs text-blue-600 hover:text-blue-700 flex items-center gap-1"
            >
              <PenLine className="h-3 w-3" />
              편집
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={handleStartEdit}
          className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
        >
          <PenLine className="h-3.5 w-3.5" />
          메모 추가
        </button>
      )}
    </div>
  );
}
