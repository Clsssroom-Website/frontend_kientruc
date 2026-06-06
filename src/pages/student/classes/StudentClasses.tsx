import { useState } from "react";
import { ClassesLayout } from "../../../layout/ClassesLayout";
import { ClassroomCard } from "../../../components/classes/ClassroomCard";
import { ClassroomActionButton } from "../../../components/classes/ClassroomActionButton";
import { JoinClassModal } from "../../../components/classes/JoinClassModal";
import { useClassroomFacade } from "../../../hooks/classroom/useClassroomFacade";

export default function StudentClasses() {
  const { 
    classes, 
    loading, 
    searchQuery, 
    setSearchQuery, 
    statusFilter, 
    setStatusFilter,
    fetchClasses
  } = useClassroomFacade();
  
  const [isJoinModalOpen, setJoinModalOpen] = useState(false);

  return (
    <ClassesLayout
      title="My Classrooms"
      description="View and access your enrolled classes"
      actionButton={
        <ClassroomActionButton role="student" onClick={() => setJoinModalOpen(true)} />
      }
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      statusFilter={statusFilter}
      onFilterChange={setStatusFilter}
      loading={loading}
      isEmpty={classes.length === 0}
      modals={
        <JoinClassModal
          isOpen={isJoinModalOpen}
          onClose={() => setJoinModalOpen(false)}
          onSuccess={() => {
            setJoinModalOpen(false);
            fetchClasses();
          }}
        />
      }
    >
      {classes.map((cls) => (
        <ClassroomCard
          key={cls.classId}
          cls={cls}
          linkTo={`/student/classes/${cls.classId}`}
        />
      ))}
    </ClassesLayout>
  );
}
