import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ChevronRight, ChevronDown, FolderOpen, FolderHeart, Plus,
  Pencil, Trash2, Check, X, FileText, FileSpreadsheet, Presentation, File, GripVertical,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { useDocuments } from "@/context/DocumentContext";
import AddCollectionDialog from "./AddCollectionDialog";

const fileIcons = {
  pdf: { icon: FileText, color: "text-red-500" },
  docx: { icon: FileText, color: "text-blue-500" },
  xlsx: { icon: FileSpreadsheet, color: "text-emerald-500" },
  pptx: { icon: Presentation, color: "text-orange-500" },
  txt: { icon: File, color: "text-slate-400" },
};

function DocItem({ doc }) {
  const navigate = useNavigate();
  const { icon: FIcon, color } = fileIcons[doc.type] || fileIcons.txt;

  const handleDragStart = (e) => {
    e.dataTransfer.setData("text/plain", doc.id);
    e.dataTransfer.effectAllowed = "move";
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onClick={() => navigate(`/documents/${doc.id}`)}
      className="flex items-center gap-1.5 px-3 py-1 text-xs rounded-md cursor-pointer text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors group"
      style={{ paddingLeft: "48px" }}
      title={doc.title}
    >
      <GripVertical className="h-3 w-3 text-slate-300 opacity-0 group-hover:opacity-100 shrink-0 cursor-grab" />
      <FIcon className={`h-3 w-3 ${color} shrink-0`} />
      <span className="truncate">{doc.title}</span>
    </div>
  );
}

function CategoryItem({ category, selectedId, onSelect, documents, level = 0, onAddChild, onRename, onRemove, onDrop, showDocs }) {
  const [expanded, setExpanded] = useState(level === 0);
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState(category.name);
  const [dragOver, setDragOver] = useState(false);
  const hasChildren = category.children && category.children.length > 0;
  const isTopLevel = level === 0;
  const isLeaf = !hasChildren;

  // Documents directly in this category
  const catDocs = documents.filter((d) => d.category_id === category.id);
  const totalDocs = countDocs(category, documents);

  const handleRename = () => {
    if (editName.trim() && editName !== category.name) onRename(category.id, editName.trim());
    setEditing(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    e.dataTransfer.dropEffect = "move";
    setDragOver(true);
  };
  const handleDragLeave = () => setDragOver(false);
  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(false);
    const docId = e.dataTransfer.getData("text/plain");
    if (docId) onDrop(docId, category.id);
  };

  return (
    <div>
      <div
        className={cn("group flex items-center", dragOver && "ring-2 ring-blue-400 ring-inset rounded-md bg-blue-50")}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {editing ? (
          <div className="flex items-center gap-1 flex-1 px-2 py-1" style={{ paddingLeft: `${level * 16 + 8}px` }}>
            <input
              className="flex-1 text-sm border border-blue-300 rounded px-1.5 py-0.5 bg-white focus:outline-none"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") handleRename(); if (e.key === "Escape") setEditing(false); }}
              autoFocus
            />
            <button onClick={handleRename} className="p-0.5 text-emerald-600 hover:bg-emerald-50 rounded"><Check className="h-3 w-3" /></button>
            <button onClick={() => setEditing(false)} className="p-0.5 text-slate-400 hover:bg-slate-100 rounded"><X className="h-3 w-3" /></button>
          </div>
        ) : (
          <>
            <button
              onClick={() => { setExpanded(!expanded); onSelect(category.id); }}
              className={cn(
                "flex-1 flex items-center gap-1.5 px-2 py-1.5 text-sm rounded-md transition-colors text-left",
                selectedId === category.id ? "bg-slate-200/70 text-blue-600 font-medium" : "text-slate-700 hover:bg-slate-100"
              )}
              style={{ paddingLeft: `${level * 16 + 8}px` }}
            >
              {expanded ? <ChevronDown className="h-3.5 w-3.5 shrink-0 text-slate-400" /> : <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />}
              <FolderOpen className={`h-3.5 w-3.5 shrink-0 ${expanded ? "text-blue-500" : "text-amber-500"}`} />
              <span className="truncate flex-1">{category.name}</span>
              <span className="text-xs text-slate-400">{totalDocs}</span>
            </button>
            <div className="hidden group-hover:flex items-center gap-0.5 pr-1">
              {isTopLevel && (
                <button onClick={() => onAddChild(category.id)} className="p-0.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded" title="하위 카테고리 추가">
                  <Plus className="h-3 w-3" />
                </button>
              )}
              <button onClick={() => { setEditName(category.name); setEditing(true); }} className="p-0.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded" title="이름 변경">
                <Pencil className="h-3 w-3" />
              </button>
              {totalDocs === 0 && (
                <button onClick={() => onRemove(category.id)} className="p-0.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded" title="삭제">
                  <Trash2 className="h-3 w-3" />
                </button>
              )}
            </div>
          </>
        )}
      </div>

      {expanded && (
        <div>
          {/* Child categories */}
          {hasChildren && category.children.map((child) => (
            <CategoryItem key={child.id} category={child} selectedId={selectedId} onSelect={onSelect} documents={documents} level={level + 1} onAddChild={onAddChild} onRename={onRename} onRemove={onRemove} onDrop={onDrop} showDocs={showDocs} />
          ))}
          {/* Documents in this category (leaf or with showDocs) */}
          {showDocs && catDocs.length > 0 && (
            <div className="py-0.5">
              {catDocs.map((doc) => <DocItem key={doc.id} doc={doc} />)}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function countDocs(category, documents) {
  let count = documents.filter((d) => d.category_id === category.id).length;
  if (category.children) category.children.forEach((child) => { count += countDocs(child, documents); });
  return count;
}

export default function Sidebar({ selectedCategory, onSelectCategory, selectedCollection, onSelectCollection }) {
  const { categories, documents, collections, addCategory, renameCategory, removeCategory, moveDocumentToCategory } = useDocuments();
  const [showAddCollection, setShowAddCollection] = useState(false);
  const [addingTopLevel, setAddingTopLevel] = useState(false);
  const [newCatName, setNewCatName] = useState("");
  const [addingChildTo, setAddingChildTo] = useState(null);
  const [childName, setChildName] = useState("");
  const [showDocs, setShowDocs] = useState(true);

  const handleAddTopLevel = () => {
    if (newCatName.trim()) { addCategory(null, newCatName.trim()); setNewCatName(""); }
    setAddingTopLevel(false);
  };

  const handleAddChild = (parentId) => { setAddingChildTo(parentId); setChildName(""); };

  const handleConfirmChild = () => {
    if (childName.trim() && addingChildTo) { addCategory(addingChildTo, childName.trim()); setChildName(""); }
    setAddingChildTo(null);
  };

  const handleDrop = (docId, categoryId) => {
    moveDocumentToCategory(docId, categoryId);
  };

  return (
    <aside className="w-64 bg-slate-50 border-r border-slate-200 shrink-0">
      <ScrollArea className="h-[calc(100vh-57px)]">
        <div className="p-2">
          {/* Collections */}
          <div className="mb-2">
            <div className="flex items-center justify-between px-2 mb-1">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">컬렉션</span>
              <button onClick={() => setShowAddCollection(true)} className="p-0.5 hover:bg-slate-200 rounded text-slate-400">
                <Plus className="h-3 w-3" />
              </button>
            </div>
            {collections.map((col) => (
              <button
                key={col.id}
                onClick={() => onSelectCollection(col.id)}
                className={cn(
                  "w-full flex items-center gap-2 px-2 py-1.5 text-sm rounded-md transition-colors text-left",
                  selectedCollection === col.id ? "bg-slate-200/70 text-blue-600 font-medium" : "text-slate-700 hover:bg-slate-100"
                )}
              >
                <FolderHeart className="h-3.5 w-3.5 text-pink-400 shrink-0" />
                <span className="truncate flex-1">{col.name}</span>
                <span className="text-xs text-slate-400">{col.docIds.length}</span>
              </button>
            ))}
          </div>

          <Separator className="my-2" />

          {/* Categories tree */}
          <div className="flex items-center justify-between px-2 mb-1">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">카테고리</span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setShowDocs(!showDocs)}
                className={cn("px-1.5 py-0.5 text-[10px] rounded border transition-colors", showDocs ? "bg-blue-50 text-blue-600 border-blue-200" : "text-slate-400 border-slate-200 hover:bg-slate-100")}
                title="문서 표시 토글"
              >
                파일
              </button>
              <button onClick={() => setAddingTopLevel(true)} className="p-0.5 hover:bg-slate-200 rounded text-slate-400" title="카테고리 추가">
                <Plus className="h-3 w-3" />
              </button>
            </div>
          </div>

          <button
            onClick={() => { onSelectCategory(null); }}
            className={cn(
              "w-full flex items-center gap-2 px-2 py-1.5 text-sm rounded-md transition-colors text-left mb-0.5",
              selectedCategory === null && !selectedCollection ? "bg-slate-200/70 text-blue-600 font-medium" : "text-slate-700 hover:bg-slate-100"
            )}
          >
            <FolderOpen className="h-3.5 w-3.5 text-slate-400" />
            <span className="flex-1">전체 문서</span>
            <span className="text-xs text-slate-400">{documents.length}</span>
          </button>

          {categories.map((cat) => (
            <div key={cat.id}>
              <CategoryItem
                category={cat}
                selectedId={selectedCategory}
                onSelect={onSelectCategory}
                documents={documents}
                onAddChild={handleAddChild}
                onRename={renameCategory}
                onRemove={removeCategory}
                onDrop={handleDrop}
                showDocs={showDocs}
              />
              {addingChildTo === cat.id && (
                <div className="flex items-center gap-1 py-1" style={{ paddingLeft: "32px" }}>
                  <input
                    className="flex-1 text-xs border border-blue-300 rounded px-1.5 py-0.5 bg-white focus:outline-none"
                    placeholder="하위 카테고리명"
                    value={childName}
                    onChange={(e) => setChildName(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter") handleConfirmChild(); if (e.key === "Escape") setAddingChildTo(null); }}
                    autoFocus
                  />
                  <button onClick={handleConfirmChild} className="p-0.5 text-emerald-600 hover:bg-emerald-50 rounded"><Check className="h-3 w-3" /></button>
                  <button onClick={() => setAddingChildTo(null)} className="p-0.5 text-slate-400 hover:bg-slate-100 rounded"><X className="h-3 w-3" /></button>
                </div>
              )}
            </div>
          ))}

          {addingTopLevel && (
            <div className="flex items-center gap-1 px-2 py-1">
              <input
                className="flex-1 text-xs border border-blue-300 rounded px-1.5 py-0.5 bg-white focus:outline-none"
                placeholder="새 카테고리명"
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") handleAddTopLevel(); if (e.key === "Escape") setAddingTopLevel(false); }}
                autoFocus
              />
              <button onClick={handleAddTopLevel} className="p-0.5 text-emerald-600 hover:bg-emerald-50 rounded"><Check className="h-3 w-3" /></button>
              <button onClick={() => setAddingTopLevel(false)} className="p-0.5 text-slate-400 hover:bg-slate-100 rounded"><X className="h-3 w-3" /></button>
            </div>
          )}
        </div>
      </ScrollArea>

      <AddCollectionDialog open={showAddCollection} onOpenChange={setShowAddCollection} />
    </aside>
  );
}
