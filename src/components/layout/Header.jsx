import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useDocuments } from "@/context/DocumentContext";

export default function Header({ searchQuery, onSearchChange }) {
  const { currentUser: user } = useDocuments();

  return (
    <header className="bg-white border-b border-slate-200 px-6 py-3 flex items-center gap-4 sticky top-0 z-30">
      <h1 className="text-lg font-semibold text-slate-900 whitespace-nowrap">
        ESG Knowledge
      </h1>

      <div className="flex-1 max-w-xl mx-auto relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <Input
          placeholder="문서, 개념, 태그로 검색..."
          className="pl-9"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="flex items-center gap-2">
        <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-medium">
          {user.name.charAt(0)}
        </div>
        <span className="text-sm text-slate-600 hidden sm:inline">{user.name}</span>
      </div>
    </header>
  );
}
