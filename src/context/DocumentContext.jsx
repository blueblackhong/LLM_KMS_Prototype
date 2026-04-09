import { createContext, useContext, useState, useCallback } from "react";
import mockData from "@/data/mock.json";

const DocumentContext = createContext(null);

const INITIAL_COLLECTIONS = [
  { id: "col-1", name: "KCGS 평가 대응", docIds: ["doc-002", "doc-005", "doc-012"] },
  { id: "col-2", name: "SR 2024 작성", docIds: ["doc-001", "doc-003", "doc-004"] },
];

const INITIAL_INSIGHTS = [
  {
    id: "ins-1",
    icon: "📊",
    message: "사회(S) 영역에 문서가 부족합니다 — 현재 2건, 권장 5건 이상",
    action: { label: "사회 영역 보기", categoryId: "cat-soc" },
  },
  {
    id: "ins-2",
    icon: "⏰",
    message: "TCFD 기후리스크 보고서가 6개월 이상 업데이트되지 않았습니다",
    action: { label: "문서 보기", docId: "doc-006" },
  },
  {
    id: "ins-3",
    icon: "🔍",
    message: "GRI 305 관련 문서 3건의 개념 매핑이 아직 미확인 상태입니다",
    action: { label: "확인하기", docId: "doc-001" },
  },
];

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

const relationLabels = {
  VERSION_OF: "이전 버전",
  SUPERSEDED_BY: "이 버전으로 대체됨",
  REFERENCES: "기반 자료로 참조",
  SAME_TOPIC: "동일 주제",
  MAPPED_STANDARD: "매핑된 표준",
};

export function DocumentProvider({ children }) {
  const [documents, setDocuments] = useState(() =>
    deepClone(mockData.documents).map((d) => ({
      ...d,
      priority: false,
      memo: null,
      feedback: {}, // { "concept:con-001": "confirmed"|"rejected", "relation:doc-002": ... }
      qaHistory: [],
    }))
  );
  const [categories, setCategories] = useState(() => deepClone(mockData.categories));
  const [collections, setCollections] = useState(deepClone(INITIAL_COLLECTIONS));
  const [insights, setInsights] = useState(deepClone(INITIAL_INSIGHTS));

  const concepts = mockData.concepts;
  const currentUser = mockData.current_user;

  const getDocument = useCallback(
    (id) => documents.find((d) => d.id === id),
    [documents]
  );

  const updateDoc = useCallback((docId, updater) => {
    setDocuments((prev) =>
      prev.map((d) => (d.id === docId ? updater(d) : d))
    );
  }, []);

  // 1. Relations
  const addRelation = useCallback(
    (docId, targetDocId, relationType) => {
      updateDoc(docId, (d) => ({
        ...d,
        related_documents: [
          ...d.related_documents,
          { id: targetDocId, relation: relationType, label: relationLabels[relationType] },
        ],
      }));
    },
    [updateDoc]
  );

  const removeRelation = useCallback(
    (docId, targetDocId) => {
      updateDoc(docId, (d) => ({
        ...d,
        related_documents: d.related_documents.filter((r) => r.id !== targetDocId),
      }));
    },
    [updateDoc]
  );

  // 2. Concepts
  const addConcept = useCallback(
    (docId, conceptId, relevance) => {
      const concept = concepts.find((c) => c.id === conceptId);
      if (!concept) return;
      updateDoc(docId, (d) => ({
        ...d,
        concepts: [...d.concepts, { id: conceptId, name: concept.name, relevance }],
      }));
    },
    [updateDoc, concepts]
  );

  const removeConcept = useCallback(
    (docId, conceptId) => {
      updateDoc(docId, (d) => ({
        ...d,
        concepts: d.concepts.filter((c) => c.id !== conceptId),
      }));
    },
    [updateDoc]
  );

  const updateConceptRelevance = useCallback(
    (docId, conceptId, newRelevance) => {
      updateDoc(docId, (d) => ({
        ...d,
        concepts: d.concepts.map((c) =>
          c.id === conceptId ? { ...c, relevance: newRelevance } : c
        ),
      }));
    },
    [updateDoc]
  );

  // 3. Feedback
  const setFeedback = useCallback(
    (docId, itemType, itemId, status) => {
      const key = `${itemType}:${itemId}`;
      updateDoc(docId, (d) => ({
        ...d,
        feedback: { ...d.feedback, [key]: d.feedback[key] === status ? null : status },
      }));
    },
    [updateDoc]
  );

  // 4. Memo
  const saveMemo = useCallback(
    (docId, memoText) => {
      updateDoc(docId, (d) => ({
        ...d,
        memo: memoText
          ? {
              text: memoText,
              created_by: currentUser.name,
              created_at: new Date().toISOString().split("T")[0],
              updated_at: new Date().toISOString().split("T")[0],
            }
          : null,
      }));
    },
    [updateDoc, currentUser]
  );

  // 5. Priority
  const togglePriority = useCallback(
    (docId) => {
      updateDoc(docId, (d) => ({ ...d, priority: !d.priority }));
    },
    [updateDoc]
  );

  // 6. Q&A
  const addQA = useCallback(
    (docId, question, answer) => {
      updateDoc(docId, (d) => ({
        ...d,
        qaHistory: [...d.qaHistory.slice(-4), { question, answer, time: new Date().toLocaleTimeString() }],
      }));
    },
    [updateDoc]
  );

  // 7. Collections
  const createCollection = useCallback((name) => {
    const id = `col-${Date.now()}`;
    setCollections((prev) => [...prev, { id, name, docIds: [] }]);
    return id;
  }, []);

  const addToCollection = useCallback((collectionId, docId) => {
    setCollections((prev) =>
      prev.map((c) =>
        c.id === collectionId && !c.docIds.includes(docId)
          ? { ...c, docIds: [...c.docIds, docId] }
          : c
      )
    );
  }, []);

  const removeFromCollection = useCallback((collectionId, docId) => {
    setCollections((prev) =>
      prev.map((c) =>
        c.id === collectionId
          ? { ...c, docIds: c.docIds.filter((id) => id !== docId) }
          : c
      )
    );
  }, []);

  // 8. Categories
  const addCategory = useCallback((parentId, name) => {
    const id = `cat-custom-${Date.now()}`;
    setCategories((prev) => {
      if (!parentId) {
        // Add top-level category
        return [...prev, { id, name, children: [] }];
      }
      // Add as child of existing category
      return prev.map((cat) => {
        if (cat.id === parentId) {
          return { ...cat, children: [...(cat.children || []), { id, name, parent: parentId }] };
        }
        return cat;
      });
    });
    return id;
  }, []);

  const renameCategory = useCallback((categoryId, newName) => {
    setCategories((prev) =>
      prev.map((cat) => {
        if (cat.id === categoryId) return { ...cat, name: newName };
        if (cat.children) {
          return {
            ...cat,
            children: cat.children.map((c) =>
              c.id === categoryId ? { ...c, name: newName } : c
            ),
          };
        }
        return cat;
      })
    );
  }, []);

  const removeCategory = useCallback((categoryId) => {
    setCategories((prev) => {
      // Check if it's a top-level category
      const isTopLevel = prev.some((c) => c.id === categoryId);
      if (isTopLevel) {
        return prev.filter((c) => c.id !== categoryId);
      }
      // Remove from children
      return prev.map((cat) => ({
        ...cat,
        children: cat.children?.filter((c) => c.id !== categoryId) || [],
      }));
    });
  }, []);

  // 9. Move document to category
  const moveDocumentToCategory = useCallback(
    (docId, categoryId) => {
      updateDoc(docId, (d) => ({ ...d, category_id: categoryId }));
    },
    [updateDoc]
  );

  // 10. Insights
  const dismissInsight = useCallback((insightId) => {
    setInsights((prev) => prev.filter((i) => i.id !== insightId));
  }, []);

  const value = {
    documents,
    categories,
    concepts,
    currentUser,
    collections,
    insights,
    getDocument,
    addRelation,
    removeRelation,
    addConcept,
    removeConcept,
    updateConceptRelevance,
    setFeedback,
    saveMemo,
    togglePriority,
    addQA,
    createCollection,
    addToCollection,
    removeFromCollection,
    addCategory,
    renameCategory,
    removeCategory,
    moveDocumentToCategory,
    dismissInsight,
  };

  return (
    <DocumentContext.Provider value={value}>{children}</DocumentContext.Provider>
  );
}

export function useDocuments() {
  const ctx = useContext(DocumentContext);
  if (!ctx) throw new Error("useDocuments must be used within DocumentProvider");
  return ctx;
}
