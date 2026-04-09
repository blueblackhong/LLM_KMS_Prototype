import { useState, useMemo } from "react";
import Layout from "@/components/layout/Layout";
import Toolbar from "@/components/library/Toolbar";
import DocumentCard from "@/components/library/DocumentCard";
import InsightBanner from "@/components/library/InsightBanner";
import { useDocuments } from "@/context/DocumentContext";

function getAllCategoryIds(categories, targetId) {
  for (const cat of categories) {
    if (cat.id === targetId) {
      const ids = [cat.id];
      if (cat.children) cat.children.forEach((c) => ids.push(c.id));
      return ids;
    }
    if (cat.children) {
      for (const child of cat.children) {
        if (child.id === targetId) return [child.id];
      }
    }
  }
  return [];
}

export default function LibraryPage() {
  const { documents, categories, collections } = useDocuments();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedCollection, setSelectedCollection] = useState(null);
  const [activeFilters, setActiveFilters] = useState([]);
  const [sortBy, setSortBy] = useState("latest");

  const toggleFilter = (key) => {
    setActiveFilters((prev) =>
      prev.includes(key) ? prev.filter((f) => f !== key) : [...prev, key]
    );
  };

  const handleSelectCategory = (catId) => {
    setSelectedCategory(catId);
    setSelectedCollection(null);
  };

  const handleSelectCollection = (colId) => {
    setSelectedCollection(colId);
    setSelectedCategory(null);
  };

  const filteredDocs = useMemo(() => {
    let docs = [...documents];

    if (selectedCategory) {
      const ids = getAllCategoryIds(categories, selectedCategory);
      docs = docs.filter((d) => ids.includes(d.category_id));
    }

    if (selectedCollection) {
      const col = collections.find((c) => c.id === selectedCollection);
      if (col) docs = docs.filter((d) => col.docIds.includes(d.id));
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      docs = docs.filter(
        (d) =>
          d.title.toLowerCase().includes(q) ||
          d.keywords?.some((k) => k.toLowerCase().includes(q)) ||
          d.tags?.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (activeFilters.includes("my")) docs = docs.filter((d) => d.uploaded_by === "김대리");
    if (activeFilters.includes("week")) {
      const weekAgo = new Date(); weekAgo.setDate(weekAgo.getDate() - 7);
      docs = docs.filter((d) => new Date(d.uploaded_at) >= weekAgo);
    }
    if (activeFilters.includes("kcgs")) docs = docs.filter((d) => d.standards?.some((s) => s.name === "KCGS"));
    if (activeFilters.includes("draft")) docs = docs.filter((d) => d.tags?.includes("초안"));
    if (activeFilters.includes("priority")) docs = docs.filter((d) => d.priority);

    if (sortBy === "latest") docs.sort((a, b) => new Date(b.uploaded_at) - new Date(a.uploaded_at));
    else if (sortBy === "name") docs.sort((a, b) => a.title.localeCompare(b.title, "ko"));
    else if (sortBy === "size") docs.sort((a, b) => b.size_kb - a.size_kb);
    else if (sortBy === "priority") docs.sort((a, b) => (b.priority ? 1 : 0) - (a.priority ? 1 : 0));

    return docs;
  }, [documents, searchQuery, selectedCategory, selectedCollection, activeFilters, sortBy, categories]);

  return (
    <Layout
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      selectedCategory={selectedCategory}
      onSelectCategory={handleSelectCategory}
      selectedCollection={selectedCollection}
      onSelectCollection={handleSelectCollection}
    >
      <div className="p-6 animate-fade-in">
        <InsightBanner />

        <Toolbar
          activeFilters={activeFilters}
          onToggleFilter={toggleFilter}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />

        {filteredDocs.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400">
            <p className="text-lg">일치하는 문서가 없습니다</p>
            <p className="text-sm mt-1">검색어나 필터를 조정해 보세요</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-6">
            {filteredDocs.map((doc) => (
              <DocumentCard key={doc.id} doc={doc} />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
