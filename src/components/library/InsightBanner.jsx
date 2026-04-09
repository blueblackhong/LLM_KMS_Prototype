import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown, ChevronUp, X, Lightbulb } from "lucide-react";
import { useDocuments } from "@/context/DocumentContext";

export default function InsightBanner() {
  const navigate = useNavigate();
  const { insights, dismissInsight } = useDocuments();
  const [collapsed, setCollapsed] = useState(false);

  if (insights.length === 0) return null;

  return (
    <div className="mb-6 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg overflow-hidden">
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-blue-800"
      >
        <span className="flex items-center gap-2">
          <Lightbulb className="h-4 w-4" />
          AI 인사이트 ({insights.length})
        </span>
        {collapsed ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
      </button>

      {!collapsed && (
        <div className="px-4 pb-3 space-y-2">
          {insights.map((insight) => (
            <div
              key={insight.id}
              className="flex items-center justify-between bg-white rounded-md px-3 py-2 border border-blue-100"
            >
              <div className="flex items-center gap-2 text-sm text-slate-700 flex-1 min-w-0">
                <span>{insight.icon}</span>
                <span className="truncate">{insight.message}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0 ml-3">
                {insight.action && (
                  <button
                    onClick={() => {
                      if (insight.action.docId) navigate(`/documents/${insight.action.docId}`);
                    }}
                    className="text-xs text-blue-600 hover:text-blue-700 whitespace-nowrap"
                  >
                    {insight.action.label}
                  </button>
                )}
                <button
                  onClick={() => dismissInsight(insight.id)}
                  className="p-1 hover:bg-slate-100 rounded text-slate-400"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
