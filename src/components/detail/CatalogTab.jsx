import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import MemoSection from "./MemoSection";
import QASection from "./QASection";

const MOCK_SECTIONS = [
  "1. CEO 인사말",
  "2. 회사 개요",
  "3. 지속가능경영 전략",
  "4. ESG 거버넌스",
  "5. 환경",
  "6. 사회",
  "7. 지배구조",
];

export default function CatalogTab({ doc }) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900 mb-2">📋 요약</h3>
        <p className="text-sm text-slate-700 leading-relaxed">{doc.summary}</p>
      </div>

      <Separator />

      <div>
        <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900 mb-2">🔑 핵심 키워드</h3>
        <div className="flex flex-wrap gap-1.5">
          {doc.keywords?.map((kw) => (
            <Badge key={kw} className="bg-blue-50 text-blue-700 border-transparent">{kw}</Badge>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900 mb-2">❓ 답할 수 있는 질문</h3>
        <ul className="space-y-1.5">
          {doc.answerable_questions?.map((q, i) => (
            <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
              <span className="text-slate-400 mt-0.5">·</span>
              <span>{q}</span>
            </li>
          ))}
        </ul>
      </div>

      <Separator />

      <div>
        <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900 mb-2">📑 섹션 구조</h3>
        <ul className="space-y-1">
          {MOCK_SECTIONS.map((section) => (
            <li key={section} className="text-sm text-slate-600 pl-2">{section}</li>
          ))}
        </ul>
      </div>

      <MemoSection docId={doc.id} />
      <QASection docId={doc.id} />
    </div>
  );
}
