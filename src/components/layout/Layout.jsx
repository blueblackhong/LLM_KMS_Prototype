import Header from "./Header";
import Sidebar from "./Sidebar";

export default function Layout({
  children,
  searchQuery = "",
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  selectedCollection,
  onSelectCollection,
  showSidebar = true,
}) {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header searchQuery={searchQuery} onSearchChange={onSearchChange} />
      <div className="flex flex-1 overflow-hidden">
        {showSidebar && (
          <Sidebar
            selectedCategory={selectedCategory}
            onSelectCategory={onSelectCategory}
            selectedCollection={selectedCollection}
            onSelectCollection={onSelectCollection}
          />
        )}
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
