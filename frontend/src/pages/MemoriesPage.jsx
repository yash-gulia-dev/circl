import { useState } from "react";
import { useParams } from "react-router-dom";
import { Image as ImageIcon, Plus } from "lucide-react";
import { useFetch } from "../hooks/useFetch";
import { circlesService } from "../services/circlesService";
import { memoriesService } from "../services/memoriesService";
import MemoryCard from "../components/memories/MemoryCard";
import AddMemoryModal from "../components/memories/AddMemoryModal";
import Button from "../components/ui/Button";
import Skeleton from "../components/ui/Skeleton";
import EmptyState from "../components/ui/EmptyState";

export default function MemoriesPage() {
  const { circleId } = useParams();
  const [modalOpen, setModalOpen] = useState(false);
  const { data: circle } = useFetch(() => circlesService.getCircleById(circleId), [circleId]);
  const { data: memories, status, refetch } = useFetch(
    () => memoriesService.getMemories(circleId),
    [circleId]
  );

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-white">
            {circle ? `${circle.emoji} ${circle.name} Memories` : "Memories"}
          </h1>
          <p className="mt-1 text-sm text-ink-400">Every moment worth keeping, in one place.</p>
        </div>
        <Button size="sm" onClick={() => setModalOpen(true)}>
          <Plus size={16} />
          Add Memory
        </Button>
      </div>

      {status === "loading" && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="aspect-[4/3] w-full rounded-2xl" />
          ))}
        </div>
      )}

      {status === "success" && memories.length === 0 && (
        <EmptyState
          icon={ImageIcon}
          title="No memories yet"
          description="Add the first one from a moment worth remembering."
          action={
            <Button size="sm" className="mt-2" onClick={() => setModalOpen(true)}>
              Add Memory
            </Button>
          }
        />
      )}

      {status === "success" && memories.length > 0 && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {memories.map((memory) => (
            <MemoryCard key={memory.id} memory={memory} />
          ))}
        </div>
      )}

      <AddMemoryModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={(payload) => memoriesService.createMemory(circleId, payload).then(refetch)}
      />
    </div>
  );
}
