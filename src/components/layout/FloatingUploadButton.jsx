import { useNavigate, useLocation } from "react-router-dom";
import { Plus } from "lucide-react";

export default function FloatingUploadButton() {
  const navigate = useNavigate();
  const location = useLocation();

  // Upload 페이지에서는 숨김
  if (location.pathname === "/upload") return null;

  return (
    <button
      onClick={() => navigate("/upload")}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-blue-600 text-white shadow-lg hover:bg-blue-700 hover:scale-110 hover:shadow-xl active:scale-95 transition-all duration-200 flex items-center justify-center group"
      title="문서 업로드"
    >
      <Plus className="h-6 w-6" />
      <span className="absolute right-16 bg-slate-900 text-white text-xs px-2.5 py-1 rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        문서 업로드
      </span>
    </button>
  );
}
