import { Menu, FileText, Edit3 } from "lucide-react";
import { useClassDetailFacade } from "../../../hooks/classroom/useClassDetailFacade";

import ClassDetailLayout from "../../../components/classes/ClassDetailLayout";
import StreamTab from "../../../components/classes/StreamTab";
import StudentAssignmentsTab from "./tabs/AssignmentsTab";
import StudentGradesTab from "./tabs/GradesTab";
import StudentDocumentsTab from "@/pages/teacher/classes/tabs/DocumentsTab";

const STUDENT_TABS = [
  { id: "stream", label: "Bảng tin", icon: <Menu size={18} /> },
  { id: "classwork", label: "Bài tập", icon: <FileText size={18} /> },
  { id: "documents", label: "Tài liệu", icon: <Edit3 size={18} /> },
  { id: "grades", label: "Điểm số", icon: <Edit3 size={18} /> },
];

export default function StudentClassDetail() {
  const {
    classId,
    classroom,
    isLoading,
    isEnded,
    activeTab,
    setActiveTab,
    initialAssignmentId
  } = useClassDetailFacade("stream");

  if (isLoading || !classroom) return <div className="p-8 text-center text-gray-500">Đang tải lớp học...</div>;

  const renderTabContent = () => {
    switch (activeTab) {
      case "stream": return <StreamTab classId={classId!} role="student" />;
      case "classwork": 
        return (
          <StudentAssignmentsTab 
            classId={classId!} 
            initialAssignmentId={initialAssignmentId}
            isEnded={isEnded}
          />
        );
      case "documents": return <StudentDocumentsTab classId={classId!} role="student" isEnded={isEnded} />;
      case "grades": return <StudentGradesTab classId={classId!} />;
      default: return null;
    }
  };

  return (
    <ClassDetailLayout
      classroom={classroom}
      role="student"
      tabs={STUDENT_TABS}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    >
      {renderTabContent()}
    </ClassDetailLayout>
  );
}
