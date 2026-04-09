import { useState } from "react";
import { Link } from "react-router-dom";
import { FileText, FileSpreadsheet, Presentation, File, Plus, X, Check, Ban } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { useDocuments } from "@/context/DocumentContext";
import AddRelationDialog from "./AddRelationDialog";
import AddConceptDialog from "./AddConceptDialog";

const fileIcons = {
  pdf: { icon: FileText, color: "text-red-500" },
  docx: { icon: FileText, color: "text-blue-500" },
  xlsx: { icon: FileSpreadsheet, color: "text-emerald-500" },
  pptx: { icon: Presentation, color: "text-orange-500" },
  txt: { icon: File, color: "text-slate-400" },
};

const relationLabels = {
  VERSION_OF: "이전 버전",
  SUPERSEDED_BY: "이 버전으로 대체됨",
  REFERENCES: "기반 자료로 참조",
  SAME_TOPIC: "동일 주제",
  MAPPED_STANDARD: "매핑된 표준",
};

function FeedbackButtons({ status, onConfirm, onReject }) {
  return (
    <div className="flex items-center gap-0.5 shrink-0">
      <button
        onClick={(e) => { e.preventDefault(); e.stopPropagation(); onConfirm(); }}
        className={`p-1 rounded transition-colors ${
          status === "confirmed"
            ? "bg-emerald-100 text-emerald-600"
            : "text-slate-300 hover:text-emerald-500 hover:bg-emerald-50"
        }`}
        title="확인"
      >
        <Check className="h-3 w-3" />
      </button>
      <button
        onClick={(e) => { e.preventDefault(); e.stopPropagation(); onReject(); }}
        className={`p-1 rounded transition-colors ${
          status === "rejected"
            ? "bg-red-100 text-red-500"
            : "text-slate-300 hover:text-red-500 hover:bg-red-50"
        }`}
        title="거부"
      >
        <Ban className="h-3 w-3" />
      </button>
    </div>
  );
}

function ConceptItem({ concept, doc, currentDocId }) {
  const { documents, removeConcept, updateConceptRelevance, setFeedback } = useDocuments();
  const [editingRelevance, setEditingRelevance] = useState(false);
  const pct = Math.round(concept.relevance * 100);
  const barColor = pct >= 90 ? "bg-blue-600" : pct >= 70 ? "bg-blue-500" : "bg-blue-400";

  const status = doc.feedback?.[`concept:${concept.id}`] || null;

  const relatedDocs = documents.filter(
    (d) => d.id !== currentDocId && d.concepts?.some((c) => c.id === concept.id)
  );

  const borderClass = status === "rejected"
    ? "border-red-200 bg-red-50/30 opacity-60"
    : status === "confirmed"
    ? "border-emerald-200 bg-emerald-50/30"
    : "border-transparent";

  return (
    <div className={`group rounded-md border p-2 transition-all ${borderClass}`}>
      <div className="flex items-center justify-between mb-1">
        <Popover>
          <PopoverTrigger asChild>
            <button className={`text-sm font-medium text-slate-900 hover:text-blue-600 text-left ${status === "rejected" ? "line-through" : ""}`}>
              {concept.name}
            </button>
          </PopoverTrigger>
          <PopoverContent align="start" className="w-64">
            <h4 className="text-sm font-semibold text-slate-900 mb-2">이 개념을 다루는 다른 문서</h4>
            {relatedDocs.length === 0 ? (
              <p className="text-xs text-slate-400">다른 문서가 없습니다</p>
            ) : (
              <div className="space-y-1.5">
                {relatedDocs.map((d) => {
                  const { icon: FIcon, color } = fileIcons[d.type] || fileIcons.txt;
                  return (
                    <Link key={d.id} to={`/documents/${d.id}`} className="flex items-center gap-2 text-sm text-slate-700 hover:text-blue-600">
                      <FIcon className={`h-3.5 w-3.5 ${color} shrink-0`} />
                      <span className="truncate">{d.title}</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </PopoverContent>
        </Popover>
        <div className="flex items-center gap-0.5">
          <FeedbackButtons
            status={status}
            onConfirm={() => setFeedback(currentDocId, "concept", concept.id, "confirmed")}
            onReject={() => setFeedback(currentDocId, "concept", concept.id, "rejected")}
          />
          <button
            onClick={() => removeConcept(currentDocId, concept.id)}
            className="p-1 rounded text-slate-300 hover:text-red-500 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      </div>

      {editingRelevance ? (
        <div className="flex items-center gap-2">
          <input type="range" min="10" max="100" value={pct}
            onChange={(e) => updateConceptRelevance(currentDocId, concept.id, Number(e.target.value) / 100)}
            className="flex-1 accent-blue-600 h-1.5" />
          <span className="text-xs text-slate-500 w-9 text-right">{pct}%</span>
          <button onClick={() => setEditingRelevance(false)} className="text-xs text-blue-600">완료</button>
        </div>
      ) : (
        <button onClick={() => setEditingRelevance(true)} className="w-full flex items-center gap-2" title="클릭하여 관련도 수정">
          <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
            <div className={`h-full ${barColor} rounded-full`} style={{ width: `${pct}%` }} />
          </div>
          <span className="text-xs text-slate-500 w-9 text-right">{pct}%</span>
        </button>
      )}
    </div>
  );
}

function StandardBadgeGroup({ standards }) {
  const grouped = {};
  standards?.forEach((s) => { if (!grouped[s.name]) grouped[s.name] = []; grouped[s.name].push(s.code); });
  return (
    <div className="space-y-3">
      {Object.entries(grouped).map(([name, codes]) => (
        <div key={name}>
          <p className="text-xs font-semibold text-slate-600 mb-1">{name}</p>
          <div className="flex flex-wrap gap-1">
            {codes.map((code) => (
              <Badge key={code} className="bg-blue-50 text-blue-700 border-transparent text-xs">{code}</Badge>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function RelatedDocItem({ relation, currentDocId }) {
  const { documents, removeRelation, setFeedback, getDocument } = useDocuments();
  const targetDoc = documents.find((d) => d.id === relation.id);
  const currentDoc = getDocument(currentDocId);
  if (!targetDoc) return null;
  const { icon: FIcon, color } = fileIcons[targetDoc.type] || fileIcons.txt;
  const status = currentDoc?.feedback?.[`relation:${relation.id}`] || null;

  const borderClass = status === "rejected"
    ? "border-red-200 bg-red-50/30 opacity-60"
    : status === "confirmed"
    ? "border-emerald-200 bg-emerald-50/30"
    : "border-transparent hover:bg-slate-100";

  return (
    <div className={`group flex items-start gap-2.5 p-2 rounded-md border transition-all ${borderClass}`}>
      <Link to={`/documents/${targetDoc.id}`} className="flex items-start gap-2.5 flex-1 min-w-0">
        <FIcon className={`h-4 w-4 ${color} shrink-0 mt-0.5`} />
        <div className="min-w-0">
          <p className={`text-sm text-slate-900 truncate ${status === "rejected" ? "line-through" : ""}`}>{targetDoc.title}</p>
          <p className="text-xs text-slate-500">{relationLabels[relation.relation] || relation.label}</p>
        </div>
      </Link>
      <div className="flex items-center gap-0.5 shrink-0">
        <FeedbackButtons
          status={status}
          onConfirm={() => setFeedback(currentDocId, "relation", relation.id, "confirmed")}
          onReject={() => setFeedback(currentDocId, "relation", relation.id, "rejected")}
        />
        <button
          onClick={() => removeRelation(currentDocId, relation.id)}
          className="p-1 rounded text-slate-300 hover:text-red-500 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <X className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}

export default function OntologyPanel({ doc }) {
  const [showRelationDialog, setShowRelationDialog] = useState(false);
  const [showConceptDialog, setShowConceptDialog] = useState(false);

  return (
    <aside className="w-80 bg-slate-50 border-l border-slate-200 p-6 overflow-y-auto shrink-0">
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-slate-900 mb-3">관련 개념</h3>
        <div className="space-y-1">
          {doc.concepts?.map((c) => <ConceptItem key={c.id} concept={c} doc={doc} currentDocId={doc.id} />)}
        </div>
        <button onClick={() => setShowConceptDialog(true)} className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 mt-2">
          <Plus className="h-3 w-3" /> 개념 추가
        </button>
      </div>

      <Separator className="my-4" />

      <div className="mb-6">
        <h3 className="text-sm font-semibold text-slate-900 mb-3">매핑된 표준</h3>
        <StandardBadgeGroup standards={doc.standards} />
      </div>

      <Separator className="my-4" />

      <div>
        <h3 className="text-sm font-semibold text-slate-900 mb-3">연관 문서</h3>
        <div className="space-y-1">
          {doc.related_documents?.map((rel) => <RelatedDocItem key={rel.id} relation={rel} currentDocId={doc.id} />)}
          {(!doc.related_documents || doc.related_documents.length === 0) && (
            <p className="text-xs text-slate-400">연관 문서 없음</p>
          )}
        </div>
        <button onClick={() => setShowRelationDialog(true)} className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 mt-2">
          <Plus className="h-3 w-3" /> 관계 추가
        </button>
      </div>

      <AddRelationDialog open={showRelationDialog} onOpenChange={setShowRelationDialog} docId={doc.id} />
      <AddConceptDialog open={showConceptDialog} onOpenChange={setShowConceptDialog} docId={doc.id} />
    </aside>
  );
}
