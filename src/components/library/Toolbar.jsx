import { useNavigate } from "react-router-dom";
import { Plus, ArrowUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

const FILTERS = [
  { key: "my", label: "내 업로드" },
  { key: "week", label: "이번 주" },
  { key: "kcgs", label: "KCGS 관련" },
  { key: "draft", label: "초안" },
  { key: "priority", label: "중요 문서" },
];

const SORT_OPTIONS = [
  { key: "latest", label: "최신순" },
  { key: "name", label: "이름순" },
  { key: "size", label: "크기순" },
  { key: "priority", label: "중요도순" },
];

export default function Toolbar({ activeFilters, onToggleFilter, sortBy, onSortChange }) {
  const navigate = useNavigate();

  return (
    <div className="flex items-center gap-3 flex-wrap">
      <Button onClick={() => navigate("/upload")} className="bg-blue-600 hover:bg-blue-700 text-white">
        <Plus className="h-4 w-4 mr-1.5" /> 업로드
      </Button>

      <div className="flex items-center gap-2 flex-wrap">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => onToggleFilter(f.key)}
            className={`px-3 py-1 text-xs rounded-full border transition-colors ${
              activeFilters.includes(f.key)
                ? "bg-blue-100 text-blue-700 border-blue-200"
                : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="ml-auto">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="text-xs">
              <ArrowUpDown className="h-3.5 w-3.5 mr-1.5" />
              {SORT_OPTIONS.find((s) => s.key === sortBy)?.label || "정렬"}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {SORT_OPTIONS.map((s) => (
              <DropdownMenuItem key={s.key} onClick={() => onSortChange(s.key)}>{s.label}</DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
