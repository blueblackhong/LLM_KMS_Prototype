import { useState } from "react";
import { Brain, Link2, FileSearch, Plus, Check, Ban } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import ConceptCard from "./ConceptCard";
import RelatedDocCard from "./RelatedDocCard";

function FeedbackToggle({ itemKey, feedbackState, onToggle }) {
  const status = feedbackState[itemKey] || null;
  return (
    <div className="flex items-center gap-0.5 shrink-0">
      <button
        onClick={() => onToggle(itemKey, "confirmed")}
        className={`p-1 rounded transition-colors ${
          status === "confirmed" ? "bg-emerald-100 text-emerald-600" : "text-slate-300 hover:text-emerald-500 hover:bg-emerald-50"
        }`}
        title="확인"
      >
        <Check className="h-3 w-3" />
      </button>
      <button
        onClick={() => onToggle(itemKey, "rejected")}
        className={`p-1 rounded transition-colors ${
          status === "rejected" ? "bg-red-100 text-red-500" : "text-slate-300 hover:text-red-500 hover:bg-red-50"
        }`}
        title="거부"
      >
        <Ban className="h-3 w-3" />
      </button>
    </div>
  );
}

export default function AiInsightPanel({ mockDoc }) {
  const [feedback, setFeedback] = useState({});

  const toggleFeedback = (key, status) => {
    setFeedback((prev) => ({ ...prev, [key]: prev[key] === status ? null : status }));
  };

  return (
    <div className="space-y-6">
      {/* Section 1 */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Brain className="h-5 w-5 text-blue-600" />
          <h3 className="text-lg font-semibold text-slate-900">AI가 이해한 내용</h3>
        </div>
        <div className="space-y-4">
          <div>
            <h4 className="text-sm font-medium text-slate-700 mb-1">요약</h4>
            <p className="text-sm text-slate-600 leading-relaxed">{mockDoc.summary}</p>
          </div>
          <div>
            <h4 className="text-sm font-medium text-slate-700 mb-1.5">키워드</h4>
            <div className="flex flex-wrap gap-1.5">
              {mockDoc.keywords?.map((kw) => (
                <Badge key={kw} className="bg-blue-50 text-blue-700 border-transparent">{kw}</Badge>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-medium text-slate-700 mb-1.5">이 문서로 답할 수 있는 질문</h4>
            <ul className="space-y-1.5">
              {mockDoc.answerable_questions?.map((q, i) => (
                <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                  <span className="text-slate-400 mt-0.5">·</span><span>{q}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <Separator />

      {/* Section 2: concepts with feedback */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <FileSearch className="h-5 w-5 text-blue-600" />
          <h3 className="text-lg font-semibold text-slate-900">자동 감지된 개념</h3>
        </div>
        <div className="space-y-3">
          {mockDoc.concepts?.map((concept) => {
            const key = `concept:${concept.id}`;
            const status = feedback[key] || null;
            return (
              <div
                key={concept.id}
                className={`rounded-lg border p-0.5 transition-all ${
                  status === "confirmed" ? "border-emerald-200 bg-emerald-50/30"
                  : status === "rejected" ? "border-red-200 bg-red-50/30 opacity-60"
                  : "border-transparent"
                }`}
              >
                <div className="flex items-center justify-between px-2 pt-1">
                  <span className={`text-xs ${status === "rejected" ? "line-through text-slate-400" : "text-transparent"}`}>
                    {status === "confirmed" ? "✓ 확인됨" : status === "rejected" ? "✗ 거부됨" : ""}
                  </span>
                  <FeedbackToggle itemKey={key} feedbackState={feedback} onToggle={toggleFeedback} />
                </div>
                <ConceptCard concept={concept} />
              </div>
            );
          })}
        </div>
        <button className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 mt-3">
          <Plus className="h-3.5 w-3.5" /> 개념 수동 추가
        </button>
      </div>

      <Separator />

      {/* Section 3: related docs with feedback */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Link2 className="h-5 w-5 text-blue-600" />
          <h3 className="text-lg font-semibold text-slate-900">관련 기존 문서</h3>
        </div>
        <div className="space-y-2">
          {mockDoc.related_documents?.map((rel) => {
            const key = `relation:${rel.id}`;
            const status = feedback[key] || null;
            return (
              <div
                key={rel.id}
                className={`flex items-center gap-1 rounded-lg border transition-all ${
                  status === "confirmed" ? "border-emerald-200 bg-emerald-50/30"
                  : status === "rejected" ? "border-red-200 bg-red-50/30 opacity-60"
                  : "border-transparent"
                }`}
              >
                <div className="flex-1">
                  <RelatedDocCard relation={rel} />
                </div>
                <div className="pr-2">
                  <FeedbackToggle itemKey={key} feedbackState={feedback} onToggle={toggleFeedback} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
