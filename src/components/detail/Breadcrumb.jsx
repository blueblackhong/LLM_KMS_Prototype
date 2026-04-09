import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import mockData from "@/data/mock.json";

export default function Breadcrumb({ categoryId }) {
  const crumbs = [{ label: "라이브러리", to: "/" }];

  for (const cat of mockData.categories) {
    if (cat.id === categoryId) {
      crumbs.push({ label: cat.name });
      break;
    }
    if (cat.children) {
      const child = cat.children.find((c) => c.id === categoryId);
      if (child) {
        crumbs.push({ label: cat.name });
        crumbs.push({ label: child.name });
        break;
      }
    }
  }

  return (
    <nav className="flex items-center gap-1 text-sm text-slate-500 mb-4">
      {crumbs.map((crumb, i) => (
        <span key={i} className="flex items-center gap-1">
          {i > 0 && <ChevronRight className="h-3.5 w-3.5" />}
          {crumb.to ? (
            <Link to={crumb.to} className="hover:text-blue-600 transition-colors">
              {crumb.label}
            </Link>
          ) : (
            <span className={i === crumbs.length - 1 ? "text-slate-700 font-medium" : ""}>
              {crumb.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
