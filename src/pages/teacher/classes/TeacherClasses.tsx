import { useState } from "react";
import { Link as LinkIcon, FolderMinus, FolderPlus } from "lucide-react";
import { ClassesLayout } from "../../../layout/ClassesLayout";
import { ClassroomCard } from "../../../components/classes/ClassroomCard";
import { ClassroomActionButton } from "../../../components/classes/ClassroomActionButton";
import { CreateClassModal } from "../../../components/classes/CreateClassModal";
import { useClassroomFacade } from "../../../hooks/classroom/useClassroomFacade";
import ConfirmModal from "../../../components/common/ConfirmModal";
import toast from "react-hot-toast";

export default function TeacherClasses() {
  const { 
    classes, 
    loading, 
    searchQuery, 
    setSearchQuery, 
    statusFilter, 
    setStatusFilter,
    toggleClassStatus,
    fetchClasses
  } = useClassroomFacade();
  
  const [isCreateModalOpen, setCreateModalOpen] = useState(false);

  // States for toggle status confirmation
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [classToToggle, setClassToToggle] = useState<{ id: string; name: string; currentStatus: string } | null>(null);

  const handleToggleStatusExecute = async () => {
    if (!classToToggle) return;
    setConfirmOpen(false);
    
    await toggleClassStatus(classToToggle.id, classToToggle.currentStatus);
    setClassToToggle(null);
  };

  return (
    <ClassesLayout
      title="Classrooms"
      description="Manage and monitor all classroom facilities"
      actionButton={
        <ClassroomActionButton role="teacher" onClick={() => setCreateModalOpen(true)} />
      }
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      statusFilter={statusFilter}
      onFilterChange={setStatusFilter}
      loading={loading}
      isEmpty={classes.length === 0}
      modals={
        <>
          <CreateClassModal
            isOpen={isCreateModalOpen}
            onClose={() => setCreateModalOpen(false)}
            onSuccess={() => {
              setCreateModalOpen(false);
              fetchClasses();
            }}
          />
          <ConfirmModal
            isOpen={confirmOpen}
            title={classToToggle?.currentStatus === "ACTIVE" ? "Đóng lớp học" : "Mở lại lớp học"}
            message={
              classToToggle?.currentStatus === "ACTIVE"
                ? `Bạn có chắc chắn muốn đóng lớp học "${classToToggle?.name}" không? Học sinh sẽ không thể nộp bài và các hoạt động chỉnh sửa sẽ bị khóa.`
                : `Bạn có chắc chắn muốn mở lại lớp học "${classToToggle?.name}" không?`
            }
            confirmLabel={classToToggle?.currentStatus === "ACTIVE" ? "Đóng lớp" : "Mở lại"}
            cancelLabel="Hủy"
            onConfirm={handleToggleStatusExecute}
            onCancel={() => {
              setConfirmOpen(false);
              setClassToToggle(null);
            }}
          />
        </>
      }
    >
      {classes.map((cls) => (
        <ClassroomCard
          key={cls.classId}  
          cls={cls}
          linkTo={`/teacher/classes/${cls.classId}`}
          actions={
            <>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  navigator.clipboard.writeText(cls.joinCode);
                  toast.success("Mã mời đã được copy!");
                }}
                className="flex-1 flex items-center justify-center gap-2 py-2 border border-gray-200 rounded-md hover:bg-gray-50 text-gray-700 text-sm transition-colors"
              >
                <LinkIcon size={16} />
                Copy link
              </button>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  setClassToToggle({ id: cls.classId, name: cls.className, currentStatus: cls.status });
                  setConfirmOpen(true);
                }}
                className={`flex-1 flex items-center justify-center gap-2 py-2 border rounded-md text-sm transition-colors ${
                  cls.status === "ACTIVE"
                    ? "border-amber-200 hover:bg-amber-50 text-amber-600"
                    : "border-emerald-200 hover:bg-emerald-50 text-emerald-600"
                }`}
              >
                {cls.status === "ACTIVE" ? (
                  <>
                    <FolderMinus size={16} />
                    Đóng lớp
                  </>
                ) : (
                  <>
                    <FolderPlus size={16} />
                    Mở lại
                  </>
                )}
              </button>
            </>
          }
        />
      ))}
    </ClassesLayout>
  );
}
