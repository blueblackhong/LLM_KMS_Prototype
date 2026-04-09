import { useState } from "react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDocuments } from "@/context/DocumentContext";

export default function AddCollectionDialog({ open, onOpenChange }) {
  const { createCollection } = useDocuments();
  const [name, setName] = useState("");

  const handleCreate = () => {
    if (!name.trim()) return;
    createCollection(name.trim());
    setName("");
    onOpenChange(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleCreate();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>새 컬렉션</DialogTitle>
          <DialogDescription>문서를 묶어 관리할 컬렉션을 만드세요.</DialogDescription>
        </DialogHeader>
        <Input
          placeholder="컬렉션 이름 (예: KCGS 평가 대응)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
        />
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>취소</Button>
          <Button
            className="bg-blue-600 hover:bg-blue-700 text-white"
            onClick={handleCreate}
            disabled={!name.trim()}
          >
            만들기
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
