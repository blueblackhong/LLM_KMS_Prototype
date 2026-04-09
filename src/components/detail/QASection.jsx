import { useState } from "react";
import { Send, Loader2, Bot, User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useDocuments } from "@/context/DocumentContext";

function generateMockAnswer(question, doc) {
  const q = question.toLowerCase();
  // Check answerable_questions for keyword match
  for (const aq of doc.answerable_questions || []) {
    const keywords = aq.replace(/[?？]/g, "").split(/\s+/).filter((w) => w.length > 1);
    const matchCount = keywords.filter((kw) => q.includes(kw.toLowerCase())).length;
    if (matchCount >= 2) {
      return `이 문서에 따르면, ${aq.replace("?", "")}에 대한 내용이 포함되어 있습니다. ${doc.summary.slice(0, 100)}...`;
    }
  }
  // Check keywords
  for (const kw of doc.keywords || []) {
    if (q.includes(kw.toLowerCase())) {
      return `"${kw}"에 대해 이 문서에서 관련 내용을 찾았습니다. ${doc.summary}`;
    }
  }
  // Generic
  return `이 문서("${doc.title}")를 기반으로 분석한 결과, 해당 질문에 대한 직접적인 답변은 문서 내에서 확인이 필요합니다. 문서의 주요 내용은 다음과 같습니다: ${doc.summary.slice(0, 150)}...`;
}

export default function QASection({ docId }) {
  const { getDocument, addQA } = useDocuments();
  const doc = getDocument(docId);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAsk = () => {
    if (!question.trim() || loading) return;
    const q = question.trim();
    setQuestion("");
    setLoading(true);

    setTimeout(() => {
      const answer = generateMockAnswer(q, doc);
      addQA(docId, q, answer);
      setLoading(false);
    }, 1000);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleAsk();
    }
  };

  return (
    <div>
      <Separator className="my-6" />
      <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900 mb-3">
        💬 이 문서에 질문하기
      </h3>

      {doc.qaHistory?.length > 0 && (
        <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
          {doc.qaHistory.map((qa, i) => (
            <div key={i} className="space-y-2">
              <div className="flex items-start gap-2">
                <User className="h-4 w-4 text-slate-400 mt-0.5 shrink-0" />
                <p className="text-sm text-slate-900">{qa.question}</p>
              </div>
              <div className="flex items-start gap-2 ml-1">
                <Bot className="h-4 w-4 text-blue-500 mt-0.5 shrink-0" />
                <p className="text-sm text-slate-600 bg-slate-50 rounded-md p-2">{qa.answer}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {loading && (
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-3">
          <Loader2 className="h-4 w-4 animate-spin" />
          AI가 문서를 분석하고 있습니다...
        </div>
      )}

      <div className="flex items-center gap-2">
        <Input
          placeholder="이 문서에 대해 질문해 보세요..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={loading}
          className="flex-1"
        />
        <button
          onClick={handleAsk}
          disabled={!question.trim() || loading}
          className="p-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <Send className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
