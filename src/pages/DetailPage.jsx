import { useParams, useNavigate } from "react-router-dom";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import Breadcrumb from "@/components/detail/Breadcrumb";
import MetaPanel from "@/components/detail/MetaPanel";
import CatalogTab from "@/components/detail/CatalogTab";
import OriginalTab from "@/components/detail/OriginalTab";
import OntologyPanel from "@/components/detail/OntologyPanel";
import { useDocuments } from "@/context/DocumentContext";

export default function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getDocument } = useDocuments();
  const doc = getDocument(id);

  if (!doc) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center gap-4">
        <p className="text-lg text-slate-600">문서를 찾을 수 없습니다</p>
        <button onClick={() => navigate("/")} className="text-blue-600 hover:text-blue-700 text-sm">
          라이브러리로 돌아가기
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <header className="bg-white border-b border-slate-200 px-6 py-3 sticky top-0 z-30">
        <Breadcrumb categoryId={doc.category_id} />
      </header>

      <div className="flex flex-1 overflow-hidden animate-fade-in">
        <MetaPanel doc={doc} />

        <div className="flex-1 overflow-y-auto p-6">
          <Tabs defaultValue="catalog">
            <TabsList className="mb-6">
              <TabsTrigger value="catalog">AI 카탈로그</TabsTrigger>
              <TabsTrigger value="original">원문</TabsTrigger>
            </TabsList>
            <TabsContent value="catalog">
              <CatalogTab doc={doc} />
            </TabsContent>
            <TabsContent value="original">
              <OriginalTab />
            </TabsContent>
          </Tabs>
        </div>

        <OntologyPanel doc={doc} />
      </div>
    </div>
  );
}
