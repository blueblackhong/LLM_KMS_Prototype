import { Pencil, X } from "lucide-react";
import mockData from "@/data/mock.json";

export default function ConceptCard({ concept }) {
  const fullConcept = mockData.concepts.find((c) => c.id === concept.id);
  const pct = Math.round(concept.relevance * 100);

  const barColor =
    pct >= 90 ? "bg-blue-600" : pct >= 70 ? "bg-blue-500" : "bg-blue-400";

  return (
    <div className="border border-slate-200 rounded-lg p-3 bg-white">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-slate-900">
          {concept.name}
        </span>
        <div className="flex items-center gap-1">
          <button className="p-1 hover:bg-slate-100 rounded text-slate-400">
            <Pencil className="h-3 w-3" />
          </button>
          <button className="p-1 hover:bg-slate-100 rounded text-slate-400">
            <X className="h-3 w-3" />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-2">
        <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className={`h-full ${barColor} rounded-full transition-all duration-500`}
            style={{ width: `${pct}%` }}
          />
        </div>
        <span className="text-xs text-slate-500 w-9 text-right">{pct}%</span>
      </div>

      {fullConcept?.standards_mapped && (
        <div className="flex flex-wrap gap-1">
          {fullConcept.standards_mapped.map((std) => (
            <span
              key={std}
              className="bg-blue-50 text-blue-700 text-xs px-1.5 py-0.5 rounded font-medium"
            >
              {std}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
